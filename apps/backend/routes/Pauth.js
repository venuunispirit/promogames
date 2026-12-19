const express = require('express');
const router = express.Router();
const db = require('../config/db');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const { sendError } = require('../lib/apiError');
const env = require('../config/env');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587', 10),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  tls: { rejectUnauthorized: false },
});

function generateOTP() {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

async function sendOTPEmail(email, otp) {
  await transporter.sendMail({
    from: `"PromoGames" <${process.env.SMTP_USER}>`,
    to: email,
    subject: `Your PromoGames login code: ${otp}`,
    html: `
      <div style="font-family:sans-serif;max-width:480px;margin:auto;padding:32px;background:#f8f8ff;border-radius:12px;">
        <div style="text-align:center;margin-bottom:24px;">
          <span style="font-size:40px;">🎮</span>
          <h2 style="color:#6366f1;margin:8px 0 0;">PromoGames</h2>
        </div>
        <p style="font-size:16px;color:#333;">Your one-time login code is:</p>
        <div style="text-align:center;margin:24px 0;">
          <span style="font-size:48px;font-weight:bold;letter-spacing:12px;color:#6366f1;">${otp}</span>
        </div>
        <p style="font-size:13px;color:#888;">This code expires in <strong>10 minutes</strong>. Do not share it with anyone.</p>
      </div>
    `,
  });
}

function playerAuth(req, res, next) {
  const token = (req.headers.authorization || '').split(' ')[1];
  if (!token) {
    return res.status(401).json({ success: false, message: 'Login required' });
  }

  try {
    req.player = jwt.verify(token, env.JWT_SECRET);
    next();
  } catch {
    return res.status(403).json({
      success: false,
      message: 'Session expired, please login again',
    });
  }
}

function playerPayload(player) {
  return {
    id: player.id,
    name: player.name,
    email: player.email,
    pc_balance: player.pc_balance,
    city: player.city,
    avatar_id: player.avatar_id,
  };
}

function issuePlayerToken(player) {
  return jwt.sign(
    {
      id: player.id,
      email: player.email,
      name: player.name,
      role: 'player',
    },
    env.JWT_SECRET,
    { expiresIn: '30d' }
  );
}

async function findPlayerByEmail(email) {
  const [rows] = await db.query(
    'SELECT * FROM players WHERE email = ? LIMIT 1',
    [email]
  );
  return rows[0] || null;
}

async function findPlayerById(id) {
  const [rows] = await db.query(
    'SELECT * FROM players WHERE id = ? LIMIT 1',
    [id]
  );
  return rows[0] || null;
}

async function createPlayerSessionResponse(res, player, extra = {}) {
  return res.json({
    success: true,
    type: 'player',
    token: issuePlayerToken(player),
    player: playerPayload(player),
    ...extra,
  });
}

// POST /api/pauth/check-email
router.post('/check-email', async (req, res) => {
  const email = String(req.body.email || '').trim();
  if (!email) {
    return res.status(400).json({
      success: false,
      message: 'Email is required',
    });
  }

  try {
    const [adminRows] = await db.query(
      'SELECT id FROM users WHERE email = ? LIMIT 1',
      [email]
    );
    if (adminRows.length) {
      return res.json({ success: true, type: 'admin' });
    }

    try {
      const [boRows] = await db.query(
        'SELECT id FROM business_owners WHERE email = ? AND is_active = 1 LIMIT 1',
        [email]
      );
      if (boRows.length) {
        return res.json({ success: true, type: 'business_owner' });
      }
    } catch {
      // Optional table/column on older installations.
    }

    try {
      const [teamRows] = await db.query(
        'SELECT id FROM internal_team WHERE email = ? LIMIT 1',
        [email]
      );
      if (teamRows.length) {
        return res.json({ success: true, type: 'internal_team' });
      }
    } catch {
      // Optional table on older installations.
    }

    const player = await findPlayerByEmail(email);
    if (player) {
      return res.json({ success: true, type: 'player' });
    }

    return res.json({ success: true, type: 'new' });
  } catch (err) {
    sendError(res, err);
  }
});

// POST /api/pauth/send-otp
router.post('/send-otp', async (req, res) => {
  const email = String(req.body.email || '').trim();
  if (!email) {
    return res.status(400).json({
      success: false,
      message: 'Email is required',
    });
  }

  try {
    const otp = generateOTP();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    await db.query(
      `UPDATE auth_tokens
       SET used = 1
       WHERE kind = 'otp' AND subject = ? AND used = 0`,
      [email]
    );

    await db.query(
      `INSERT INTO auth_tokens
       (kind, subject, token, expires_at, used, created_at)
       VALUES ('otp', ?, ?, ?, 0, NOW())`,
      [email, otp, expiresAt]
    );

    try {
      await sendOTPEmail(email, otp);
      console.log(`OTP email sent to ${email}`);
    } catch (emailErr) {
      console.error('OTP email delivery failed for', email, emailErr.message);
    }

    return res.json({
      success: true,
      message: `OTP sent to ${email}`,
    });
  } catch (err) {
    console.error('send-otp error:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to send OTP. Check SMTP config.',
    });
  }
});

// POST /api/pauth/verify-otp
router.post('/verify-otp', async (req, res) => {
  const email = String(req.body.email || '').trim();
  const otp = String(req.body.otp || '');

  if (!email || !otp) {
    return res.status(400).json({
      success: false,
      message: 'Email and OTP are required',
    });
  }

  try {
    if (!(otp === '0000' && process.env.NODE_ENV === 'development')) {
      const [otpRows] = await db.query(
        `SELECT id
         FROM auth_tokens
         WHERE kind = 'otp'
           AND subject = ?
           AND token = ?
           AND used = 0
           AND expires_at > NOW()
         ORDER BY created_at DESC
         LIMIT 1`,
        [email, otp]
      );

      if (!otpRows.length) {
        return res.status(400).json({
          success: false,
          message: 'Invalid or expired OTP',
        });
      }

      await db.query(
        'UPDATE auth_tokens SET used = 1 WHERE id = ?',
        [otpRows[0].id]
      );
    }

    let player = await findPlayerByEmail(email);

    if (player) {
      return createPlayerSessionResponse(res, player);
    }

    // Internal team members can also receive player accounts.
    try {
      const [teamRows] = await db.query(
        'SELECT id, name FROM internal_team WHERE email = ? LIMIT 1',
        [email]
      );

      if (teamRows.length) {
        const teamMember = teamRows[0];

        await db.query(
          `INSERT INTO players (name, email, pc_balance, avatar_id)
           VALUES (?, ?, 100, 'av-3')
           ON DUPLICATE KEY UPDATE id = LAST_INSERT_ID(id)`,
          [teamMember.name || email, email]
        );

        player = await findPlayerByEmail(email);
        if (player) {
          return createPlayerSessionResponse(res, player);
        }
      }
    } catch (teamErr) {
      // Keep optional internal-team integration non-blocking.
      console.error('Internal team player creation:', teamErr.message);
    }

    if (req.body.register === true) {
      const tempToken = jwt.sign(
        { email, role: 'pending' },
        env.JWT_SECRET,
        { expiresIn: '15m' }
      );

      return res.json({
        success: true,
        type: 'new',
        tempToken,
      });
    }

    const fallbackName = (
      email.split('@')[0]
        .replace(/[^a-zA-Z0-9_ ]/g, '')
        .trim() || 'Player'
    ).slice(0, 60);

    try {
      const [insertResult] = await db.query(
        `INSERT INTO players
         (name, email, pc_balance, avatar_id, profile_complete)
         VALUES (?, ?, 100, 'av-1', 0)`,
        [fallbackName, email]
      );

      const playerId = insertResult.insertId;

      await db.query(
        `INSERT INTO wallet_transactions
         (player_id, type, points, note, created_at)
         VALUES (?, 'earn', 100, 'Welcome bonus', NOW())`,
        [playerId]
      );

      player = await findPlayerById(playerId);

      return res.json({
        success: true,
        type: 'player',
        created: true,
        token: issuePlayerToken(player),
        player: playerPayload(player),
      });
    } catch (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        player = await findPlayerByEmail(email);
        if (player) {
          return createPlayerSessionResponse(res, player);
        }
      }
      throw err;
    }
  } catch (err) {
    sendError(res, err);
  }
});

// POST /api/pauth/check-username
router.post('/check-username', async (req, res) => {
  try {
    const username = String(req.body.username || '').trim().toLowerCase();

    if (username.length < 3) {
      return res.json({
        available: false,
        message: 'Username must be at least 3 characters',
      });
    }

    if (!/^[a-z0-9_]+$/.test(username)) {
      return res.json({
        available: false,
        message: 'Only lowercase letters, numbers and underscores',
      });
    }

    const [[row]] = await db.query(
      'SELECT id FROM players WHERE username = ? LIMIT 1',
      [username]
    );

    return res.json({ available: !row });
  } catch (err) {
    sendError(res, err);
  }
});

// POST /api/pauth/register
router.post('/register', async (req, res) => {
  const {
    tempToken,
    name,
    username: rawUsername,
    dob,
    whatsapp,
    city,
    pincode,
    avatar_id,
  } = req.body;

  if (!tempToken || !name || !rawUsername) {
    return res.status(400).json({
      success: false,
      message: 'Missing required fields',
    });
  }

  const cleanName = String(name).trim().slice(0, 100);
  const username = String(rawUsername).trim().toLowerCase();

  if (!cleanName) {
    return res.status(400).json({
      success: false,
      message: 'Name is required',
    });
  }

  if (username.length < 3 || !/^[a-z0-9_]+$/.test(username)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid username format',
    });
  }

  let email;

  try {
    const decoded = jwt.verify(tempToken, env.JWT_SECRET);
    if (decoded.role !== 'pending') {
      throw new Error('Invalid token type');
    }
    email = decoded.email;
  } catch {
    return res.status(403).json({
      success: false,
      message: 'Registration session expired. Please login again.',
    });
  }

  try {
    const existing = await findPlayerByEmail(email);
    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'Account already exists for this email',
      });
    }

    const [[duplicate]] = await db.query(
      'SELECT id FROM players WHERE username = ? LIMIT 1',
      [username]
    );

    if (duplicate) {
      return res.status(409).json({
        success: false,
        message: 'Username already taken',
      });
    }

    const [insertResult] = await db.query(
      `INSERT INTO players
       (name, username, dob, email, whatsapp, city, pincode,
        pc_balance, avatar_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, 100, ?)`,
      [
        cleanName,
        username,
        dob || null,
        email,
        whatsapp || null,
        city || null,
        pincode || null,
        avatar_id || 'av-3',
      ]
    );

    const playerId = insertResult.insertId;

    await db.query(
      `INSERT INTO wallet_transactions
       (player_id, type, points, note, created_at)
       VALUES (?, 'earn', 100, 'Welcome bonus', NOW())`,
      [playerId]
    );

    const player = await findPlayerById(playerId);
    const token = issuePlayerToken(player);

    return res.json({
      success: true,
      token,
      player: playerPayload(player),
    });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        success: false,
        message: 'Email or username already exists',
      });
    }
    sendError(res, err);
  }
});

// PUT /api/pauth/update-username
router.put('/update-username', playerAuth, async (req, res) => {
  try {
    const username = String(req.body.username || '').trim().toLowerCase();

    if (username.length < 3 || !/^[a-z0-9_]+$/.test(username)) {
      return res.status(400).json({
        success: false,
        message: 'Username must be 3+ chars: lowercase letters, numbers, _',
      });
    }

    const [[duplicate]] = await db.query(
      'SELECT id FROM players WHERE username = ? AND id != ? LIMIT 1',
      [username, req.player.id]
    );

    if (duplicate) {
      return res.status(409).json({
        success: false,
        message: 'Username already taken',
      });
    }

    const [[me]] = await db.query(
      'SELECT username, username_changed_at FROM players WHERE id = ?',
      [req.player.id]
    );

    if (me?.username && me?.username_changed_at) {
      const days =
        (Date.now() - new Date(me.username_changed_at).getTime()) / 86400000;

      if (days < 30) {
        return res.status(429).json({
          success: false,
          message: `You can change your username again in ${Math.ceil(30 - days)} day(s)`,
        });
      }
    }

    await db.query(
      `UPDATE players
       SET username = ?, username_changed_at = NOW(), profile_complete = 1
       WHERE id = ?`,
      [username, req.player.id]
    );

    return res.json({
      success: true,
      message: 'Username updated',
      username,
    });
  } catch (err) {
    sendError(res, err);
  }
});

// GET /api/pauth/me
router.get('/me', playerAuth, async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT id, name, username, dob, email, whatsapp, city, pincode,
              pc_balance, avatar_id, profile_complete, created_at,
              TIMESTAMPDIFF(YEAR, dob, CURDATE()) AS age
       FROM players
       WHERE id = ?`,
      [req.player.id]
    );

    if (!rows.length) {
      return res.status(404).json({
        success: false,
        message: 'Player not found',
      });
    }

    return res.json({ success: true, player: rows[0] });
  } catch (err) {
    sendError(res, err);
  }
});

// PATCH /api/pauth/me
router.patch('/me', playerAuth, async (req, res) => {
  try {
    const fields = [];
    const values = [];

    if (req.body.name !== undefined) {
      const name = String(req.body.name).trim().slice(0, 100);
      if (name) {
        fields.push('name = ?');
        values.push(name);
      }
    }

    if (req.body.avatar_id !== undefined) {
      fields.push('avatar_id = ?');
      values.push(req.body.avatar_id);
    }

    if (req.body.username !== undefined) {
      const username = String(req.body.username).trim().toLowerCase();

      if (username.length >= 3 && /^[a-z0-9_]+$/.test(username)) {
        const [[duplicate]] = await db.query(
          'SELECT id FROM players WHERE username = ? AND id != ? LIMIT 1',
          [username, req.player.id]
        );

        if (duplicate) {
          return res.status(409).json({
            success: false,
            message: 'Username already taken',
          });
        }

        fields.push('username = ?');
        values.push(username);
      } else if (username.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Invalid username format',
        });
      }
    }

    if (!fields.length) {
      return res.status(400).json({
        success: false,
        message: 'No fields to update',
      });
    }

    values.push(req.player.id);

    await db.query(
      `UPDATE players SET ${fields.join(', ')} WHERE id = ?`,
      values
    );

    await db.query(
      `UPDATE players
       SET profile_complete = 1
       WHERE id = ? AND name IS NOT NULL AND username IS NOT NULL`,
      [req.player.id]
    );

    const [rows] = await db.query(
      `SELECT id, name, username, dob, email, whatsapp, city, pincode,
              pc_balance, avatar_id, profile_complete, created_at,
              TIMESTAMPDIFF(YEAR, dob, CURDATE()) AS age
       FROM players
       WHERE id = ?`,
      [req.player.id]
    );

    return res.json({ success: true, player: rows[0] });
  } catch (err) {
    sendError(res, err);
  }
});

// GET /api/pauth/transactions
router.get('/transactions', playerAuth, async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT t.*, g.name AS game_name
       FROM wallet_transactions t
       LEFT JOIN games g ON t.game_id = g.id
       WHERE t.player_id = ?
       ORDER BY t.created_at DESC
       LIMIT 50`,
      [req.player.id]
    );

    return res.json({ success: true, transactions: rows });
  } catch (err) {
    sendError(res, err);
  }
});

// GET /api/pauth/rewards
router.get('/rewards', async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT r.*, r.pc_cost AS pp_cost,
              c.name AS brand, c.bg_color, c.text_color
       FROM rewards r
       JOIN clients c ON r.client_id = c.id
       WHERE r.is_active = 1
         AND (r.stock = -1 OR r.stock > 0)
       ORDER BY r.pc_cost ASC`
    );

    return res.json({ success: true, rewards: rows });
  } catch (err) {
    sendError(res, err);
  }
});

// GET /api/pauth/leaderboard
router.get('/leaderboard', async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT id, name, username, pc_balance, avatar_id
       FROM players
       ORDER BY pc_balance DESC
       LIMIT 50`
    );

    return res.json({ success: true, leaderboard: rows });
  } catch (err) {
    sendError(res, err);
  }
});

module.exports = router;
module.exports.playerAuth = playerAuth;
