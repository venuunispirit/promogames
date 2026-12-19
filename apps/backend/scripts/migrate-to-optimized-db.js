/**
 * migrate-to-optimized-db.js
 *
 * One-shot migration from the legacy per-game-table schema to the optimized
 * schema defined in sql/optimized_schema.sql (from "db optimisation.xlsx").
 *
 * SAFE BY DEFAULT:
 *  - Creates new tables (IF NOT EXISTS). Does NOT drop legacy tables.
 *  - Copies data table-group by table-group.
 *  - Idempotent where possible (INSERT IGNORE / ON DUPLICATE KEY UPDATE).
 *
 * Run locally first. Verify. THEN deploy to Oracle.
 *   node apps/backend/scripts/migrate-to-optimized-db.js
 */
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const DRY = process.argv.includes('--dry-run');

async function tableExists(db, name) {
  const [r] = await db.query(
    "SELECT COUNT(*) c FROM information_schema.tables WHERE table_schema = DATABASE() AND table_name = ?",
    [name]
  );
  return r[0].c > 0;
}
async function cols(db, name) {
  const [r] = await db.query(
    "SELECT COLUMN_NAME FROM information_schema.columns WHERE table_schema = DATABASE() AND table_name = ?",
    [name]
  );
  return new Set(r.map(x => x.COLUMN_NAME));
}
async function count(db, name) {
  const [r] = await db.query(`SELECT COUNT(*) c FROM \`${name}\``);
  return r[0].c;
}
function pick(row, keys) {
  const out = {};
  for (const k of keys) if (row[k] !== undefined) out[k] = row[k];
  return out;
}
async function ensureCols(conn, table, wanted) {
  if (!(await tableExists(conn, table))) return new Set();
  const have = await cols(conn, table);
  for (const [col, def] of wanted) {
    if (have.has(col)) continue;
    try { await conn.query(`ALTER TABLE \`${table}\` ADD COLUMN \`${col}\` ${def}`); console.log(`  + added ${table}.${col}`); have.add(col); }
    catch (e) { console.warn(`  ! could not add ${table}.${col}: ${e.message}`); }
  }
  return have;
}
function normVal(v) {
  if (v === undefined) return null;
  if (v instanceof Date) return v;
  if (Buffer.isBuffer(v)) return v;
  if (Array.isArray(v) || (v && typeof v === 'object')) {
    try { return JSON.stringify(v); } catch { return null; }
  }
  return v;
}
async function insertRows(conn, table, rows, mappingFn, { updateCols = [], ignore = false, throwOnError = false } = {}) {
  if (!rows.length) return 0;
  const targetCols = await cols(conn, table);
  let n = 0;
  for (const r of rows) {
    const rec = mappingFn(r);
    const entries = Object.entries(rec).filter(([k,v]) => targetCols.has(k) && v !== undefined);
    if (!entries.length) continue;
    const ks = entries.map(([k]) => `\`${k}\``).join(',');
    const qs = entries.map(()=>'?').join(',');
    const vals = entries.map(([,v]) => normVal(v));
    const upd = updateCols.filter(c => targetCols.has(c) && rec[c] !== undefined).map(c => `\`${c}\`=VALUES(\`${c}\`)`).join(', ');
    const sql = upd
      ? `INSERT INTO \`${table}\` (${ks}) VALUES (${qs}) ON DUPLICATE KEY UPDATE ${upd}`
      : `INSERT ${ignore ? 'IGNORE ' : ''}INTO \`${table}\` (${ks}) VALUES (${qs})`;
    try { await conn.query(sql, vals); n++; } catch (e) {
      if (throwOnError) throw e;
      console.warn(`  ! ${table} row skipped: ${e.message}`);
    }
  }
  return n;
}

async function main() {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    multipleStatements: true,
  });
  console.log(`Connected to ${process.env.DB_NAME} (${DRY ? 'DRY RUN' : 'LIVE'})`);

  // 1) Apply optimized schema
  const schemaSql = fs.readFileSync(path.join(__dirname, '../sql/optimized_schema.sql'), 'utf8');
  async function applySchema(sql) {
    const raw = sql.split(/;\s*\r?\n/).map(x => x.trim()).filter(Boolean);
    let created = 0, skipped = 0;
    for (let stmt of raw) {
      stmt = stmt.split(/\r?\n/).filter(line => !line.trim().startsWith('--')).join('\n').trim();
      if (!stmt) continue;
      if (/^SET\s+/i.test(stmt)) { try { await conn.query(stmt); } catch {} continue; }
      try {
        await conn.query(stmt);
        if (/^CREATE TABLE/i.test(stmt)) created++;
      } catch (e) {
        const msg = String(e.message || '').toLowerCase();
        if (/^CREATE TABLE/i.test(stmt) && (e.code === 'ER_FK_INCOMPATIBLE_COLUMNS' || e.code === 'ER_CANT_CREATE_TABLE' || e.errno === 1215 || e.errno === 1005 || e.errno === 1824 || msg.includes('foreign key'))) {
          const noFk = stmt.split('\n').filter(line => !/^\s*CONSTRAINT\s+/i.test(line.trim())).join('\n').replace(/,\s*\n(\s*\)\s*ENGINE)/i, '\n$1');
          try {
            await conn.query(noFk);
            created++;
            const t = (stmt.match(/CREATE TABLE IF NOT EXISTS `([^`]+)`/i) || [])[1] || '?';
            console.warn(`Created ${t} without FKs (${e.code || e.errno || 'fk-error'})`);
          } catch (e2) {
            // Table might already exist with incompatible name/schema; log and continue
            console.warn(`  ! Could not create ${(stmt.match(/CREATE TABLE IF NOT EXISTS \`([^`]+)\`/i)||[])[1]||'?'}: ${e2.message}`);
            skipped++;
          }
        } else if (e && (e.code === 'ER_TABLE_EXISTS_ERROR' || e.code === 'ER_DUP_KEYNAME' || e.code === 'ER_DUP_FIELDNAME')) {
          skipped++;
        } else {
          // don't abort whole migration for one DDL issue; log it
          console.warn(`  ! DDL skipped: ${e.message}`);
          skipped++;
        }
      }
    }
    console.log(`  Schema DDL: ${created} created/ok, ${skipped} skipped`);
  }
  if (!DRY) {
    await conn.query('SET FOREIGN_KEY_CHECKS=0');
    await applySchema(schemaSql);
    await conn.query('SET FOREIGN_KEY_CHECKS=1');
    console.log('✅ Optimized schema ensured');
  } else {
    console.log('DRY RUN: would apply apps/backend/sql/optimized_schema.sql');
  }

  const newSchemaPresent = await tableExists(conn, 'game_types');
  if (DRY && !newSchemaPresent) {
    console.log('DRY RUN: new tables not present (DDL not applied in dry-run). Will report source counts only; no writes/selects against new tables.');
  }

  // 2) Seed game_types from legacy games.category + known types
  const knownTypes = [
    ['quiz','Quiz','question'],['crossword','Crossword','puzzle'],['spin','Spin Wheel','spin'],
    ['memory','Memory','puzzle'],['jigsaw','Jigsaw','puzzle'],['wordsearch','Word Search','puzzle'],
    ['pouring','Pouring','puzzle'],['typer','Typer','arcade'],['screw','Screw','puzzle'],
    ['tower','Tower','arcade'],['math','Math','puzzle'],['maze','Maze','puzzle'],['classicmaze','Classic Maze','puzzle'],
    ['stickmaze','Stick Maze','puzzle'],['2048','2048','puzzle'],['snake','Snake','arcade'],
    ['nagaraja','Naga Raja','arcade'],['catch','Catch','arcade'],['reaction','Reaction','arcade'],
    ['simon','Simon','arcade'],['connect4','Connect 4','board'],['flappy','Flappy','arcade'],
    ['bounce','Bounce','arcade'],['space','Space Shooter','arcade'],['bejeweled','Bejeweled','puzzle'],
    ['tetris','Tetris','arcade'],['stack','Stack','arcade'],['whackamole','Whack A Mole','arcade'],
    ['hanoi','Tower of Hanoi','puzzle'],['breakout','Breakout','arcade'],['bubbleshooter','Bubble Shooter','arcade'],
    ['carlaunch','Car Launch','arcade'],['tictactoe','Tic Tac Toe','board'],['stressbuster','Stress Buster','arcade'],
    ['soundify','Soundify','question'],['arrowescape','Arrow Escape','puzzle'],['bowling','Bowling','arcade'],
    ['sudoku','Sudoku','puzzle'],['minesweeper','Minesweeper','puzzle'],['wordscramble','Word Scramble','puzzle'],
    ['rps','Rock Paper Scissors','arcade'],['snakeandladder','Snake and Ladder','board'],['ludo','Ludo','board'],
    ['carrom','Carrom','board'],['tictactoemultiplayer','Tic Tac Toe Multiplayer','board'],
    ['spotregistration','Spot Registration','spotreg'],['candyblast','Candy Blast','puzzle'],['chess','Chess','board'],
  ];
  if (!DRY) {
    for (const [code,name,family] of knownTypes) {
      await conn.query('INSERT IGNORE INTO game_types (code,name,family,is_active) VALUES (?,?,?,1)', [code,name,family]);
    }
    console.log('✅ game_types seeded');
  } else {
    console.log(`DRY RUN: would seed ${knownTypes.length} game_types`);
  }

  // 3) Migrate clients (shape is close)
  if (await tableExists(conn,'clients')) {
    if (!DRY) await ensureCols(conn,'clients', [
      ['slug','VARCHAR(255) NULL'],['contact_name','VARCHAR(255) NULL'],['phone','VARCHAR(50) NULL'],['address','TEXT NULL'],['logo_url','VARCHAR(500) NULL'],['notes','TEXT NULL'],['created_by','INT UNSIGNED NULL'],['updated_at','TIMESTAMP NULL']
    ]);
    const [rows] = await conn.query('SELECT * FROM clients');
    const n = DRY ? rows.length : await insertRows(conn,'clients', rows, (r)=>({
      id:r.id, company_name:r.company_name, slug:r.slug||null, contact_name:r.contact_name||null,
      email:r.email||null, phone:r.phone||null, address:r.address||null, logo_url:r.logo_url||null,
      notes:r.notes||null, created_by:r.created_by||null, created_at:r.created_at||null, updated_at:r.updated_at||null,
    }), { updateCols:['company_name','slug','contact_name','email','phone','address','logo_url','notes','updated_at'] });
    console.log(`clients ${DRY?'would migrate':'migrated'} (${n}/${rows.length})`);
  }

  // 4) Preserve legacy users and synchronize password hashes.
  // Authentication still reads users.password. Do not merge other login tables here.
  if (!DRY) {
    await ensureCols(conn, 'users', [
      ['phone','VARCHAR(20) NULL'],
      ['permissions','JSON NULL'],
      ['is_active','TINYINT(1) DEFAULT 1'],
      ['password_hash','VARCHAR(255) NULL'],
      ['updated_at','TIMESTAMP NULL'],
      ['created_at','TIMESTAMP NULL']
    ]);
    await conn.query(
      'UPDATE users SET password_hash = password WHERE password_hash IS NULL AND password IS NOT NULL'
    );
  }
  const [existingUsers] = await conn.query('SELECT COUNT(*) AS n FROM users');
  console.log('users preserved (existing accounts: ' + existingUsers[0].n + ')');

  // 5) Migrate games
  if (await tableExists(conn,'games')) {
    if (!DRY) await ensureCols(conn,'games', [
      ['game_type_id','SMALLINT UNSIGNED NULL'],['template_id','INT UNSIGNED NULL'],['parent_game_id','INT UNSIGNED NULL'],['slug','VARCHAR(255) NULL'],['intro_video_url','VARCHAR(500) NULL'],['status',"VARCHAR(30) NULL"],['is_active','TINYINT(1) DEFAULT 1'],['show_in_play_page','TINYINT(1) DEFAULT 1'],['show_in_hero_page','TINYINT(1) DEFAULT 0'],['force_login','TINYINT(1) DEFAULT 0'],['testing_started_at','DATETIME NULL'],['created_by','INT UNSIGNED NULL'],['updated_by','INT UNSIGNED NULL'],['thumbnail_url','VARCHAR(500) NULL'],['updated_at','TIMESTAMP NULL'],['category','VARCHAR(50) NULL'],['game_type','VARCHAR(50) NULL'],['game_name','VARCHAR(255) NULL']
    ]);
    const [games] = await conn.query('SELECT * FROM games');
    const typeMap = new Map();
    if (!DRY || newSchemaPresent) {
      try { const [gts] = await conn.query('SELECT id, code FROM game_types'); for (const gt of gts) typeMap.set(gt.code, gt.id); } catch (e) { if (!DRY) throw e; }
    }
    let n=0;
    for (const g of games) {
      const cat = (g.category || g.game_type || 'quiz').toLowerCase();
      let typeId = typeMap.get(cat) || null;
      if (!typeId && !DRY) {
        try { await conn.query('INSERT IGNORE INTO game_types (code,name,family,is_active) VALUES (?,?,?,1)', [cat, cat, 'arcade']); const [gt2] = await conn.query('SELECT id FROM game_types WHERE code = ? LIMIT 1', [cat]); typeId = gt2[0]?.id || null; if (typeId) typeMap.set(cat, typeId); } catch {}
      }
      if (DRY) { n++; continue; }
      const base = {
        id:g.id, client_id:g.client_id||null, game_type_id:typeId, template_id:g.template_id||null, parent_game_id:g.parent_game_id||null,
        name:g.name||g.game_name||'Untitled', game_name:g.name||g.game_name||'Untitled', slug:g.slug||null, description:g.description||null,
        category:g.category || g.game_type || cat, game_type:g.category || g.game_type || cat,
        thumbnail_url:g.thumbnail_url||g.thumbnail||null, intro_video_url:g.intro_video_url||null, status:g.status||'development', is_active:g.is_active ?? 1,
        show_in_play_page:g.show_in_play_page ?? 1, show_in_hero_page:g.show_in_hero_page ?? 0, force_login:g.force_login ?? 0, testing_started_at:g.testing_started_at||null,
        created_by:g.created_by||null, updated_by:g.updated_by||null, created_at:g.created_at||null, updated_at:g.updated_at||null
      };
      let added = 0;
      try {
        added = await insertRows(conn,'games',[g],()=>base, { updateCols:['name','game_name','slug','description','status','is_active','game_type_id','category','game_type','thumbnail_url','intro_video_url','show_in_play_page','show_in_hero_page','force_login','updated_at'], throwOnError:true });
      } catch (e) {
        const slim = { ...base }; delete slim.game_type; delete slim.category; delete slim.status;
        try { added = await insertRows(conn,'games',[g],()=>slim, { updateCols:['name','game_name','slug','description','is_active','game_type_id','thumbnail_url','intro_video_url','show_in_play_page','show_in_hero_page','force_login','updated_at'], throwOnError:true }); }
        catch (e2) { console.warn(`  ! games row ${g.id} skipped: ${e2.message}`); }
      }
      n += added;
    }
    console.log(`games ${DRY?'would migrate':'migrated'} (${n}/${games.length})`);
  }

  // 6) Merge all per-game *_settings into the single game_settings row.
  // Keep a complete per-source copy under type_config.__by_table, while also
  // exposing non-conflicting keys at the top level for existing consumers.
  if (!DRY) await ensureCols(conn,'game_settings', [['primary_color','VARCHAR(20) NULL'],['bg_color','VARCHAR(20) NULL'],['font_family','VARCHAR(100) NULL'],['bg_image_url','VARCHAR(500) NULL'],['logo_url','VARCHAR(500) NULL'],['thankyou_bg_image_url','VARCHAR(500) NULL'],['heading_1','VARCHAR(500) NULL'],['heading_2','VARCHAR(500) NULL'],['heading_3','VARCHAR(500) NULL'],['description_text','TEXT NULL'],['intro_text','TEXT NULL'],['outro_text','TEXT NULL'],['thankyou_subtitle','TEXT NULL'],['meta_description','TEXT NULL'],['terms_enabled','TINYINT(1) DEFAULT 0'],['terms_text','TEXT NULL'],['terms_url','VARCHAR(500) NULL'],['redirect_url','VARCHAR(500) NULL'],['redirect_delay','SMALLINT NULL'],['redirect_open_new_tab','TINYINT(1) DEFAULT 0'],['show_timer','TINYINT(1) DEFAULT 0'],['time_limit_seconds','INT NULL'],['difficulty','VARCHAR(20) NULL'],['text_colors','JSON NULL'],['buttons','JSON NULL'],['sounds','JSON NULL'],['type_config','JSON NULL'],['created_at','TIMESTAMP NULL'],['updated_at','TIMESTAMP NULL']]);

  const [settingTables] = await conn.query(
    "SELECT table_name FROM information_schema.tables WHERE table_schema = DATABASE() AND RIGHT(table_name, 9) = '_settings' ORDER BY table_name"
  );
  const commonCols = new Set(['game_id','primary_color','bg_color','font_family','bg_image_url','logo_url','thankyou_bg_image_url','heading_1','heading_2','heading_3','description_text','intro_text','outro_text','thankyou_subtitle','meta_description','terms_enabled','terms_text','terms_url','redirect_url','redirect_delay','redirect_open_new_tab','show_timer','time_limit_seconds','difficulty','text_colors','buttons','sounds','type_config','created_at','updated_at','id']);
  const commonFields = ['primary_color','bg_color','font_family','bg_image_url','logo_url','thankyou_bg_image_url','heading_1','heading_2','heading_3','description_text','intro_text','outro_text','thankyou_subtitle','meta_description','terms_enabled','terms_text','terms_url','redirect_url','redirect_delay','redirect_open_new_tab','show_timer','time_limit_seconds','difficulty','text_colors','buttons','sounds'];
  let settingsCount = 0;

  for (const t of settingTables) {
    const table = t.TABLE_NAME || t.table_name;
    if (table === 'game_settings' || !(await tableExists(conn, table))) continue;
    const sc = await cols(conn, table);
    if (!sc.has('game_id')) continue;
    const orderBy = sc.has('id') ? ' ORDER BY id' : '';
    const [rows] = await conn.query(`SELECT * FROM \`${table}\`${orderBy}`);
    for (const r of rows) {
      if (!r.game_id) continue;
      const base = {};
      for (const c of commonFields) {
        if (sc.has(c) && r[c] !== undefined && r[c] !== null && r[c] !== '') base[c] = r[c];
      }
      const sourceConfig = {};
      for (const [k, v] of Object.entries(r)) {
        if (!commonCols.has(k)) sourceConfig[k] = v;
      }

      if (!DRY) {
        try {
          // Ensure exactly one target row per game_id.
          await conn.query('INSERT IGNORE INTO game_settings (game_id) VALUES (?)', [r.game_id]);

          const [existingRows] = await conn.query(
            'SELECT type_config FROM game_settings WHERE game_id = ? LIMIT 1',
            [r.game_id]
          );
          let config = existingRows[0]?.type_config || {};
          if (typeof config === 'string') {
            try { config = JSON.parse(config || '{}'); } catch { config = {}; }
          }
          if (!config || typeof config !== 'object' || Array.isArray(config)) config = {};

          const byTable = config.__by_table && typeof config.__by_table === 'object'
            ? config.__by_table : {};
          byTable[table] = { ...(byTable[table] || {}), ...sourceConfig };
          config.__by_table = byTable;

          // Keep legacy flat keys available; table-specific copies above prevent
          // loss when two source tables use the same setting name.
          for (const [key, value] of Object.entries(sourceConfig)) {
            if (!Object.prototype.hasOwnProperty.call(config, key)) config[key] = value;
          }

          await conn.query(
            'UPDATE game_settings SET type_config = ? WHERE game_id = ?',
            [JSON.stringify(config), r.game_id]
          );

          // Only non-empty source values update common columns. Later tables
          // are processed in stable alphabetical order.
          const updates = Object.entries(base);
          if (updates.length) {
            const setSql = updates.map(([key]) => `\`${key}\` = ?`).join(', ');
            await conn.query(
              `UPDATE game_settings SET ${setSql} WHERE game_id = ?`,
              [...updates.map(([, value]) => normVal(value)), r.game_id]
            );
          }
          settingsCount++;
        } catch (e) {
          console.warn(`  ! game_settings ${table} game_id=${r.game_id}: ${e.message}`);
        }
      } else {
        settingsCount++;
      }
    }
    console.log(`  - ${table}: ${rows.length}`);
  }
  console.log(`✅ settings migrated (${settingsCount} source rows from ${settingTables.length} tables; merged by game_id)`);

  // 7) Migrate questions/options (mostly same)
  if (await tableExists(conn,'questions')) {
    if (!DRY) await ensureCols(conn,'questions', [['image_url','VARCHAR(500) NULL'],['expected_answer','VARCHAR(500) NULL'],['comparison_type','VARCHAR(20) NULL'],['style','JSON NULL'],['sounds','JSON NULL'],['position','INT NULL'],['question_type','VARCHAR(50) NULL']]);
    const [rows] = await conn.query('SELECT * FROM questions');
    const n = DRY ? rows.length : await insertRows(conn,'questions', rows, (r)=>({
      id:r.id, game_id:r.game_id, question_type:r.question_type||null, question_text:r.question_text,
      image_url:r.question_image_url||r.image_url||null, position:r.question_order ?? r.position ?? 0,
      expected_answer:r.answer_text||r.expected_answer||null, comparison_type:r.comparison_type||null,
      style: JSON.stringify({question_color:r.question_color,question_bg_image_url:r.question_bg_image_url,overlay_animation_in:r.overlay_animation_in,overlay_animation_out:r.overlay_animation_out,overlay_idle_time:r.overlay_idle_time}),
      sounds: JSON.stringify({sound_neutral_id:r.sound_neutral_id||null})
    }), { updateCols:['question_text','question_type','image_url','position','expected_answer','comparison_type','style','sounds'] });
    console.log(`questions ${DRY?'would migrate':'migrated'} (${n}/${rows.length})`);
  }
  if (await tableExists(conn,'options')) {
    if (!DRY) await ensureCols(conn,'options', [['image_url','VARCHAR(500) NULL'],['style','JSON NULL'],['position','INT NULL']]);
    const [rows] = await conn.query('SELECT * FROM options');
    const n = DRY ? rows.length : await insertRows(conn,'options', rows, (r)=>({
      id:r.id, question_id:r.question_id, option_text:r.option_text, image_url:r.option_image_url||r.image_url||null, is_correct:r.is_correct?1:0, position:r.option_order ?? r.position ?? 0,
      style: JSON.stringify({option_overlay_image_url:r.option_overlay_image_url,option_color:r.option_color,option_text_color:r.option_text_color})
    }), { updateCols:['option_text','image_url','is_correct','position','style'] });
    console.log(`options ${DRY?'would migrate':'migrated'} (${n}/${rows.length})`);
  }

  // 8) Migrate player_sessions / player_answers
  if (await tableExists(conn,'player_sessions')) {
    if (!DRY) await ensureCols(conn,'player_sessions', [['player_id','INT UNSIGNED NULL'],['device_id','VARCHAR(100) NULL'],['referred_by','VARCHAR(100) NULL'],['total_scoreable','INT DEFAULT 0'],['pc_awarded','TINYINT(1) DEFAULT 0'],['email_sent','TINYINT(1) DEFAULT 0'],['source_type','VARCHAR(50) NULL'],['utm','JSON NULL'],['player_data','JSON NULL'],['selected_question_ids','JSON NULL'],['completed_at','TIMESTAMP NULL'],['score','INT DEFAULT 0'],['completed','TINYINT(1) DEFAULT 0']]);
    const [rows] = await conn.query('SELECT * FROM player_sessions');
    let n = 0;
    for (const r of rows) {
      const asJson = (v) => {
        if (v == null || v === '') return null;
        if (typeof v === 'object') { try { return JSON.stringify(v); } catch { return null; } }
        if (typeof v === 'string') {
          const t = v.trim();
          if (!t) return null;
          try { JSON.parse(t); return t; } catch { return JSON.stringify(t); }
        }
        return JSON.stringify(v);
      };
      const rec = {
        id:r.id, game_id:r.game_id, player_id:r.player_id||r.promo_player_id||null, session_token:r.session_token||null, device_id:r.device_id||null, referred_by:r.referred_by||null,
        score:r.score||0, total_scoreable:r.total_scoreable||0, completed:r.completed?1:0, pc_awarded:r.pc_awarded?1:0, email_sent:r.email_sent?1:0, source_type:r.source_type||null,
        utm: JSON.stringify({utm_source:r.utm_source,utm_medium:r.utm_medium,utm_campaign:r.utm_campaign,utm_content:r.utm_content,utm_term:r.utm_term,gclid:r.gclid,fbclid:r.fbclid}),
        player_data: asJson(r.player_data), selected_question_ids: asJson(r.selected_question_ids), completed_at:r.completed_at||null, created_at:r.created_at||null
      };
      if (DRY) { n++; continue; }
      try {
        n += await insertRows(conn,'player_sessions',[r],()=>rec,{ updateCols:['score','total_scoreable','completed','pc_awarded','email_sent','completed_at','player_data','utm'], throwOnError:true });
      } catch (e) {
        const rec2 = { ...rec, player_data: null, selected_question_ids: null, utm: null };
        try { n += await insertRows(conn,'player_sessions',[r],()=>rec2,{ updateCols:['score','total_scoreable','completed','pc_awarded','email_sent','completed_at'], throwOnError:true }); }
        catch (e2) { console.warn(`  ! player_sessions row ${r.id} skipped: ${e2.message}`); }
      }
    }
    console.log(`player_sessions ${DRY?'would migrate':'migrated'} (${n}/${rows.length})`);
  }
  if (await tableExists(conn,'player_answers')) {
    if (!DRY) await ensureCols(conn,'player_answers', [['item_id','BIGINT UNSIGNED NULL'],['option_ids','JSON NULL'],['answered_at','TIMESTAMP NULL'],['answer_text','TEXT NULL']]);
    const [rows] = await conn.query('SELECT * FROM player_answers');
    const n = DRY ? rows.length : await insertRows(conn,'player_answers', rows, (r)=>({
      id:r.id, session_id:r.session_id, question_id:r.question_id||null, item_id:r.item_id||null, option_id:r.option_id||null, answer_text:r.answer_text||null, is_correct:r.is_correct?1:0, option_ids:r.option_ids||null, answered_at:r.answered_at||r.created_at||null
    }), { updateCols:['is_correct','answer_text','option_id','option_ids','answered_at'] });
    console.log(`player_answers ${DRY?'would migrate':'migrated'} (${n}/${rows.length})`);
  }

  // 9) Migrate per-game content tables -> game_items (generic)
  if (!DRY) await ensureCols(conn,'game_items', [['game_id','INT UNSIGNED NULL'],['item_type','VARCHAR(30) NULL'],['position','INT NULL'],['text_1','VARCHAR(500) NULL'],['text_2','VARCHAR(500) NULL'],['image_url','VARCHAR(500) NULL'],['media_id','INT UNSIGNED NULL'],['data','JSON NULL'],['created_at','TIMESTAMP NULL'],['updated_at','TIMESTAMP NULL']]);
  const contentMap = [
    ['crossword_words','crossword_word', (r)=>({word_text:r.word_text,clue:r.clue,direction:r.direction,start_row:r.start_row,start_col:r.start_col,points:r.points})],
    ['wordsearch_words','wordsearch_word', (r)=>({word_text:r.word_text,points:r.points})],
    ['memory_tiles','memory_tile', (r)=>({tile_image_url:r.tile_image_url,tile_label:r.tile_label,pair_index:r.pair_index})],
    ['soundify_songs','soundify_song', (r)=>({title:r.title,artist:r.artist,audio_url:r.audio_url,option_1:r.option_1,option_2:r.option_2,option_3:r.option_3,option_4:r.option_4,correct_option:r.correct_option})],
    ['spin_segments','spin_segment', (r)=>({label:r.label,color:r.color,probability:r.probability,prize_description:r.prize_description,coupon_code:r.coupon_code,segment_type:r.segment_type,icon:r.icon,image_url:r.image_url,weight:r.weight})],
    ['typer_words','typer_word', (r)=>({word_text:r.word_text})],
    ['wordscramble_words','wordscramble_word', (r)=>({word_text:r.word_text,hint:r.hint})],
    ['arrowescape_levels','arrowescape_level', (r)=>({ ...r })],
    ['bounce_levels','bounce_level', (r)=>({ ...r })],
    ['bounce_objects','bounce_object', (r)=>({ ...r })],
    ['space_enemies','space_enemy', (r)=>({ ...r })],
    ['space_levels','space_level', (r)=>({ ...r })],
    ['space_ships','space_ship', (r)=>({ ...r })],
    ['space_weapons','space_weapon', (r)=>({ ...r })],
  ];
  for (const [table, itemType, mapper] of contentMap) {
    if (!(await tableExists(conn, table))) continue;
    const [rows] = await conn.query(`SELECT * FROM \`${table}\``);
    const n = DRY ? rows.length : await insertRows(conn,'game_items', rows, (r)=> {
      const data = mapper(r);
      return {
        id: r.id || null, game_id: r.game_id || null, item_type: itemType,
        position: r.word_order ?? r.tile_order ?? r.position ?? r.level_index ?? r.order_index ?? r.id ?? 0,
        text_1: r.word_text || r.title || r.label || r.tile_label || r.name || null,
        text_2: r.clue || r.hint || r.artist || null,
        image_url: r.tile_image_url || r.image_url || r.audio_url || r.thumbnail_url || null,
        data: JSON.stringify(data), created_at: r.created_at || null
      };
    }, { updateCols:['data','text_1','text_2','image_url','position'] });
    console.log(`${table} -> game_items (${n}/${rows.length})`);
  }

  // 9b) Per-game score/progress tables -> player_scores (metrics JSON keeps game-specific cols)
  if (!DRY) await ensureCols(conn,'player_scores', [['session_id','BIGINT UNSIGNED NULL'],['game_id','INT UNSIGNED NULL'],['player_id','INT UNSIGNED NULL'],['item_id','BIGINT UNSIGNED NULL'],['score','INT NULL'],['completed','TINYINT(1) DEFAULT 0'],['metrics','JSON NULL'],['created_at','TIMESTAMP NULL']]);
  const scoreTables = [
    'maze_progress','stickmaze_progress','math_progress','bounce_progress','space_progress',
    'game2048_scores','tetris_scores','hanoi_scores','breakout_scores','bubbleshooter_scores','whackamole_scores',
    'bejeweled_sessions'
  ];
  for (const table of scoreTables) {
    if (!(await tableExists(conn, table))) continue;
    const [rows] = await conn.query(`SELECT * FROM \`${table}\``);
    const n = DRY ? rows.length : await insertRows(conn,'player_scores', rows, (r)=> {
      const metrics = { ...r, __source_table: table };
      delete metrics.id; delete metrics.game_id; delete metrics.player_id; delete metrics.session_id; delete metrics.score; delete metrics.completed; delete metrics.created_at;
      return {
        game_id:r.game_id || null, player_id:r.player_id || r.promo_player_id || null, session_id:r.session_id || null, item_id:r.item_id || null,
        score: r.score ?? r.best_score ?? r.points ?? r.moves ?? 0,
        completed: (r.completed || r.is_completed) ? 1 : 0,
        metrics: JSON.stringify(metrics), created_at: r.created_at || r.updated_at || null
      };
    }, { ignore: true });
    console.log(`${table} -> player_scores (${n}/${rows.length})`);
  }

  // 9c) player_best_scores -> player_game_stats
  if (!DRY) await ensureCols(conn,'player_game_stats', [['player_id','INT UNSIGNED NULL'],['game_id','INT UNSIGNED NULL'],['best_score','INT NULL'],['plays','INT NULL'],['updated_at','TIMESTAMP NULL']]);
  if (await tableExists(conn,'player_best_scores')) {
    const [rows] = await conn.query('SELECT * FROM player_best_scores');
    const n = DRY ? rows.length : await insertRows(conn,'player_game_stats', rows, (r)=>({
      player_id: r.promo_player_id || r.player_id, game_id: r.game_id,
      best_score: r.best_score ?? r.score ?? 0, plays: r.plays ?? r.play_count ?? 1, updated_at: r.updated_at || r.created_at || null
    }), { updateCols:['best_score','plays','updated_at'] });
    console.log(`player_best_scores -> player_game_stats (${n}/${rows.length})`);
  }

  // 9d) promo_players -> players (preserve IDs)
  if (!DRY) await ensureCols(conn,'players', [['username','VARCHAR(50) NULL'],['username_changed_at','DATETIME NULL'],['name','VARCHAR(100) NULL'],['email','VARCHAR(150) NULL'],['whatsapp','VARCHAR(20) NULL'],['dob','DATE NULL'],['city','VARCHAR(100) NULL'],['pincode','VARCHAR(10) NULL'],['avatar_id','VARCHAR(50) NULL'],['pc_balance','INT NULL'],['profile_complete','TINYINT(1) DEFAULT 0'],['created_at','TIMESTAMP NULL'],['updated_at','TIMESTAMP NULL']]);
  if (!process.env.SKIP_PLAYERS_WALLET && await tableExists(conn,'promo_players')) {
    const [rows] = await conn.query('SELECT * FROM promo_players');
    const n = DRY ? rows.length : await insertRows(conn,'players', rows, (r)=>({
      id:r.id, username:r.username||null, username_changed_at:r.username_changed_at||null, name:r.name||null, email:r.email||null, whatsapp:r.whatsapp||r.phone||null,
      dob:r.dob||null, city:r.city||null, pincode:r.pincode||null, avatar_id:r.avatar_id||null, pc_balance:r.pc_balance ?? r.promo_coins ?? 0,
      profile_complete:r.profile_complete?1:0, created_at:r.created_at||null, updated_at:r.updated_at||null
    }), { updateCols:['name','email','whatsapp','pc_balance','profile_complete','updated_at','username','city','pincode','avatar_id'] });
    console.log(`promo_players -> players (${n}/${rows.length})`);
  }

  // 9e) pc_transactions -> wallet_transactions
  if (!DRY) await ensureCols(conn,'wallet_transactions', [['player_id','INT UNSIGNED NULL'],['type','VARCHAR(30) NULL'],['points','INT NULL'],['game_id','INT UNSIGNED NULL'],['session_id','BIGINT UNSIGNED NULL'],['level','INT NULL'],['note','VARCHAR(255) NULL'],['created_at','TIMESTAMP NULL']]);
  if (!process.env.SKIP_PLAYERS_WALLET && await tableExists(conn,'pc_transactions')) {
    const [rows] = await conn.query('SELECT * FROM pc_transactions');
    const n = DRY ? rows.length : await insertRows(conn,'wallet_transactions', rows, (r)=>({
      id:r.id, player_id:r.promo_player_id || r.player_id || null, type:r.type || r.tx_type || 'earn', points:r.points ?? r.amount ?? 0,
      game_id:r.game_id || null, session_id:r.session_id || null, level:r.level || null, note:r.note || r.description || null, created_at:r.created_at || null
    }), { updateCols:['points','note','type'] });
    console.log(`pc_transactions -> wallet_transactions (${n}/${rows.length})`);
  }

  // 9f) otp_tokens/trusted_devices -> auth_tokens (idempotent source identity)
if (!DRY) {
  await ensureCols(conn, 'auth_tokens', [
    ['kind','VARCHAR(30) NULL'],
    ['subject','VARCHAR(150) NULL'],
    ['token','VARCHAR(255) NULL'],
    ['meta','JSON NULL'],
    ['expires_at','DATETIME NULL'],
    ['used','TINYINT(1) DEFAULT 0'],
    ['created_at','TIMESTAMP NULL'],
    ['source_table','VARCHAR(64) NULL'],
    ['source_id','BIGINT UNSIGNED NULL']
  ]);

  const [idx] = await conn.query(
    "SELECT 1 FROM information_schema.statistics WHERE table_schema=DATABASE() AND table_name='auth_tokens' AND index_name='uq_auth_tokens_source' LIMIT 1"
  );
  if (!idx.length) {
    await conn.query(
      'ALTER TABLE auth_tokens ADD UNIQUE KEY uq_auth_tokens_source (source_table, source_id)'
    );
  }

  // Assign the earliest existing migrated row to each original OTP row.
  // Retain extra historical rows for verification; do not delete them here.
  await conn.query(`
    UPDATE auth_tokens a
    JOIN (
      SELECT MIN(id) AS keep_id,
             CAST(JSON_UNQUOTE(JSON_EXTRACT(meta, '$.id')) AS UNSIGNED) AS source_id
      FROM auth_tokens
      WHERE kind='otp'
        AND source_table IS NULL
        AND JSON_EXTRACT(meta, '$.id') IS NOT NULL
      GROUP BY CAST(JSON_UNQUOTE(JSON_EXTRACT(meta, '$.id')) AS UNSIGNED)
    ) k ON k.keep_id = a.id
    SET a.source_table='otp_tokens', a.source_id=k.source_id
    WHERE a.source_table IS NULL
  `);
}

for (const src of ['otp_tokens', 'trusted_devices']) {
  if (!(await tableExists(conn, src))) continue;
  const [rows] = await conn.query('SELECT * FROM `' + src + '`');

  const n = DRY ? rows.length : await insertRows(
    conn,
    'auth_tokens',
    rows,
    (r) => ({
      kind: src === 'otp_tokens' ? 'otp' : 'trusted_device',
      subject: r.email || r.promo_player_id || r.subject || null,
      token: r.otp_code || r.token || r.device_token || null,
      meta: JSON.stringify(r),
      expires_at: r.expires_at || null,
      used: r.used ? 1 : 0,
      created_at: r.created_at || null,
      source_table: src,
      source_id: r.id
    }),
    {
      updateCols: ['subject','token','meta','expires_at','used','created_at']
    }
  );

  console.log(`${src} -> auth_tokens (${n}/${rows.length})`);
}

  // 10) form_fields
  if (await tableExists(conn,'form_fields')) {
    if (!DRY) await ensureCols(conn,'form_fields', [['field_options','JSON NULL'],['position','INT NULL']]);
    const [rows] = await conn.query('SELECT * FROM form_fields');
    let n = 0;
    for (const r of rows) {
      let opts = r.field_options ?? null;
      if (typeof opts === 'string') {
        const t = opts.trim();
        if (!t) opts = null;
        else { try { JSON.parse(t); opts = t; } catch { opts = JSON.stringify(t); } }
      } else if (opts != null) {
        try { opts = JSON.stringify(opts); } catch { opts = null; }
      }
      const rec = { id:r.id, game_id:r.game_id, field_label:r.field_label, field_type:r.field_type, field_options:opts, is_required:r.is_required?1:0, position:r.field_order ?? r.position ?? 0 };
      if (DRY) { n++; continue; }
      try { n += await insertRows(conn,'form_fields',[r],()=>rec,{ updateCols:['field_label','field_type','field_options','is_required','position'], throwOnError:true }); }
      catch(e){
        const rec2 = { ...rec, field_options:null };
        try { n += await insertRows(conn,'form_fields',[r],()=>rec2,{ updateCols:['field_label','field_type','field_options','is_required','position'], throwOnError:true }); }
        catch(e2){ console.warn(`  ! form_fields row ${r.id} skipped: ${e2.message}`); }
      }
    }
    console.log(`form_fields ${DRY?'would migrate':'migrated'} (${n}/${rows.length})`);

  // post-check summary
  const checks = ['game_types','games','game_settings','game_items','questions','options','player_sessions','player_answers','player_scores','players','wallet_transactions','auth_tokens'];
  console.log('\nPost-migration row counts (target tables):');
  for (const t of checks) {
    if (await tableExists(conn,t)) {
      try { const [r] = await conn.query(`SELECT COUNT(*) c FROM \`${t}\``); console.log(`  ${t}: ${r[0].c}`); } catch(e) { console.log(`  ${t}: error ${e.message}`); }
    } else {
      console.log(`  ${t}: MISSING`);
    }
  }
  }

  console.log('\nMigration pass complete.');
  console.log('NOTE: Per-game score/progress tables and some game-specific content tables may need additional mapping.');
  console.log('Legacy tables were NOT dropped. Verify, then switch code to new schema table-group by table-group.');
  await conn.end();
}

main().catch(e => { console.error('Migration failed:', e); process.exit(1); });
