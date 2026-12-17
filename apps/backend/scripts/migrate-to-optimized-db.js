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
  if (!DRY) await conn.query(schemaSql);
  console.log('✅ Optimized schema ensured');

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
  for (const [code,name,family] of knownTypes) {
    if (!DRY) await conn.query(
      'INSERT IGNORE INTO game_types (code,name,family,is_active) VALUES (?,?,?,1)', [code,name,family]
    );
  }
  console.log('✅ game_types seeded');

  // 3) Migrate clients (shape is close)
  if (await tableExists(conn,'clients')) {
    const c = await cols(conn,'clients');
    const [rows] = await conn.query('SELECT * FROM clients');
    for (const r of rows) {
      const rec = {
        id:r.id, company_name:r.company_name, slug:r.slug||null, contact_name:r.contact_name||null,
        email:r.email||null, phone:r.phone||null, address:r.address||null, logo_url:r.logo_url||null,
        notes:r.notes||null, created_by:r.created_by||null, created_at:r.created_at||null, updated_at:r.updated_at||null,
      };
      if (!DRY) await conn.query(
        `INSERT INTO clients (id,company_name,slug,contact_name,email,phone,address,logo_url,notes,created_by,created_at,updated_at)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?)
         ON DUPLICATE KEY UPDATE company_name=VALUES(company_name), slug=VALUES(slug), contact_name=VALUES(contact_name),
           email=VALUES(email), phone=VALUES(phone), address=VALUES(address), logo_url=VALUES(logo_url), notes=VALUES(notes)`,
        [rec.id,rec.company_name,rec.slug,rec.contact_name,rec.email,rec.phone,rec.address,rec.logo_url,rec.notes,rec.created_by,rec.created_at,rec.updated_at]
      );
    }
    console.log(`✅ clients migrated (${rows.length})`);
  }

  // 4) Migrate users <- users/internal_team/business_developers (best-effort)
  const userSources = [
    { table:'users', role:null },
    { table:'internal_team', role:'team' },
    { table:'business_developers', role:'business_developer' },
  ];
  for (const src of userSources) {
    if (!(await tableExists(conn, src.table))) continue;
    const c = await cols(conn, src.table);
    const [rows] = await conn.query(`SELECT * FROM \`${src.table}\``);
    for (const r of rows) {
      const role = r.role || src.role || 'admin';
      const name = r.name || r.full_name || r.username || r.email || 'User';
      const email = r.email || `migrated-${src.table}-${r.id}@local.invalid`;
      const pass = r.password || r.password_hash || null;
      const permissions = r.permissions ? (typeof r.permissions === 'string' ? r.permissions : JSON.stringify(r.permissions)) : null;
      const isActive = (r.is_active === 0 || r.active === 0) ? 0 : 1;
      if (!DRY) await conn.query(
        `INSERT INTO users (name,email,phone,password_hash,role,permissions,is_active,created_at,updated_at)
         VALUES (?,?,?,?,?,?,?,COALESCE(?,NOW()),COALESCE(?,NOW()))
         ON DUPLICATE KEY UPDATE name=VALUES(name), role=VALUES(role), password_hash=COALESCE(VALUES(password_hash),password_hash)`,
        [name, email, r.phone||null, pass, role, permissions, isActive, r.created_at||null, r.updated_at||null]
      );
    }
    console.log(`✅ users migrated from ${src.table} (${rows.length})`);
  }

  // 5) Migrate games
  if (await tableExists(conn,'games')) {
    const [games] = await conn.query('SELECT * FROM games');
    for (const g of games) {
      const cat = (g.category || g.game_type || 'quiz').toLowerCase();
      const [gt] = await conn.query('SELECT id FROM game_types WHERE code = ? LIMIT 1', [cat]);
      let typeId = gt[0]?.id;
      if (!typeId) {
        if (!DRY) await conn.query('INSERT IGNORE INTO game_types (code,name,family,is_active) VALUES (?,?,?,1)', [cat, cat, 'arcade']);
        const [gt2] = await conn.query('SELECT id FROM game_types WHERE code = ? LIMIT 1', [cat]);
        typeId = gt2[0]?.id || null;
      }
      if (!DRY) await conn.query(
        `INSERT INTO games (id,client_id,game_type_id,template_id,parent_game_id,name,slug,description,thumbnail_url,intro_video_url,status,is_active,show_in_play_page,show_in_hero_page,force_login,testing_started_at,created_by,updated_by,created_at,updated_at)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
         ON DUPLICATE KEY UPDATE name=VALUES(name), slug=VALUES(slug), description=VALUES(description), status=VALUES(status), is_active=VALUES(is_active), game_type_id=VALUES(game_type_id)`,
        [g.id, g.client_id||null, typeId, g.template_id||null, g.parent_game_id||null, g.name||g.game_name||'Untitled', g.slug||null, g.description||null,
         g.thumbnail_url||g.thumbnail||null, g.intro_video_url||null, g.status||'development', g.is_active ?? 1,
         g.show_in_play_page ?? 1, g.show_in_hero_page ?? 0, g.force_login ?? 0, g.testing_started_at||null,
         g.created_by||null, g.updated_by||null, g.created_at||null, g.updated_at||null]
      );
    }
    console.log(`✅ games migrated (${games.length})`);
  }

  // 6) Migrate per-game *_settings -> game_settings (common + type_config JSON)
  const [settingTables] = await conn.query(
    "SELECT table_name FROM information_schema.tables WHERE table_schema = DATABASE() AND table_name LIKE '%\\\\_settings'"
  );
  const commonCols = new Set(['game_id','primary_color','bg_color','font_family','bg_image_url','logo_url','thankyou_bg_image_url','heading_1','heading_2','heading_3','description_text','intro_text','outro_text','thankyou_subtitle','meta_description','terms_enabled','terms_text','terms_url','redirect_url','redirect_delay','redirect_open_new_tab','show_timer','time_limit_seconds','difficulty','text_colors','buttons','sounds','type_config','created_at','updated_at','id']);
  let settingsCount = 0;
  for (const t of settingTables) {
    const table = t.TABLE_NAME || t.table_name;
    if (table === 'game_settings') continue;
    if (!(await tableExists(conn, table))) continue;
    const sc = await cols(conn, table);
    if (!sc.has('game_id')) continue;
    const [rows] = await conn.query(`SELECT * FROM \`${table}\``);
    for (const r of rows) {
      const base = {};
      for (const c of commonCols) { if (c !== 'id' && c !== 'type_config' && r[c] !== undefined) base[c] = r[c]; }
      const typeConfig = {};
      for (const [k,v] of Object.entries(r)) {
        if (commonCols.has(k)) continue;
        typeConfig[k] = v;
      }
      base.type_config = JSON.stringify(typeConfig);
      // ensure row exists
      const fields = ['game_id','primary_color','bg_color','font_family','bg_image_url','logo_url','thankyou_bg_image_url','heading_1','heading_2','heading_3','description_text','intro_text','outro_text','thankyou_subtitle','meta_description','terms_enabled','terms_text','terms_url','redirect_url','redirect_delay','redirect_open_new_tab','show_timer','time_limit_seconds','difficulty','text_colors','buttons','sounds','type_config'];
      const vals = fields.map(f => base[f] !== undefined ? base[f] : null);
      if (!base.game_id) continue;
      if (!DRY) await conn.query(
        `INSERT INTO game_settings (${fields.map(f=>'`'+f+'`').join(',')})
         VALUES (${fields.map(()=>'?').join(',')})
         ON DUPLICATE KEY UPDATE type_config=JSON_MERGE_PATCH(COALESCE(type_config,'{}'), VALUES(type_config)),
           primary_color=COALESCE(VALUES(primary_color),primary_color),
           bg_color=COALESCE(VALUES(bg_color),bg_color),
           bg_image_url=COALESCE(VALUES(bg_image_url),bg_image_url),
           logo_url=COALESCE(VALUES(logo_url),logo_url)`,
        vals
      );
      settingsCount++;
    }
    console.log(`  - ${table}: ${rows.length}`);
  }
  console.log(`✅ settings migrated (${settingsCount} rows from ${settingTables.length} tables)`);

  // 7) Migrate questions/options (mostly same)
  if (await tableExists(conn,'questions')) {
    const [rows] = await conn.query('SELECT * FROM questions');
    for (const r of rows) {
      if (!DRY) await conn.query(
        `INSERT INTO questions (id,game_id,question_type,question_text,image_url,position,expected_answer,comparison_type,style,sounds)
         VALUES (?,?,?,?,?,?,?,?,?,?)
         ON DUPLICATE KEY UPDATE question_text=VALUES(question_text), question_type=VALUES(question_type)`,
        [r.id, r.game_id, r.question_type||null, r.question_text, r.question_image_url||r.image_url||null, r.question_order ?? r.position ?? 0,
         r.answer_text||r.expected_answer||null, r.comparison_type||null,
         JSON.stringify({question_color:r.question_color,question_bg_image_url:r.question_bg_image_url,overlay_animation_in:r.overlay_animation_in,overlay_animation_out:r.overlay_animation_out,overlay_idle_time:r.overlay_idle_time}),
         JSON.stringify({sound_neutral_id:r.sound_neutral_id||null})]
      );
    }
    console.log(`✅ questions migrated (${rows.length})`);
  }
  if (await tableExists(conn,'options')) {
    const [rows] = await conn.query('SELECT * FROM options');
    for (const r of rows) {
      if (!DRY) await conn.query(
        `INSERT INTO options (id,question_id,option_text,image_url,is_correct,position,style)
         VALUES (?,?,?,?,?,?,?)
         ON DUPLICATE KEY UPDATE option_text=VALUES(option_text), is_correct=VALUES(is_correct)`,
        [r.id, r.question_id, r.option_text, r.option_image_url||r.image_url||null, r.is_correct?1:0, r.option_order ?? r.position ?? 0,
         JSON.stringify({option_overlay_image_url:r.option_overlay_image_url,option_color:r.option_color,option_text_color:r.option_text_color})]
      );
    }
    console.log(`✅ options migrated (${rows.length})`);
  }

  // 8) Migrate player_sessions / player_answers
  if (await tableExists(conn,'player_sessions')) {
    const sc = await cols(conn,'player_sessions');
    const [rows] = await conn.query('SELECT * FROM player_sessions');
    for (const r of rows) {
      if (!DRY) await conn.query(
        `INSERT INTO player_sessions (id,game_id,player_id,session_token,device_id,referred_by,score,total_scoreable,completed,pc_awarded,email_sent,source_type,utm,player_data,selected_question_ids,completed_at,created_at)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
         ON DUPLICATE KEY UPDATE score=VALUES(score), completed=VALUES(completed)`,
        [r.id, r.game_id, r.player_id||null, r.session_token||null, r.device_id||null, r.referred_by||null,
         r.score||0, r.total_scoreable||0, r.completed?1:0, r.pc_awarded?1:0, r.email_sent?1:0, r.source_type||null,
         JSON.stringify({utm_source:r.utm_source,utm_medium:r.utm_medium,utm_campaign:r.utm_campaign,utm_content:r.utm_content,utm_term:r.utm_term,gclid:r.gclid,fbclid:r.fbclid}),
         r.player_data||null, r.selected_question_ids||null, r.completed_at||null, r.created_at||null]
      );
    }
    console.log(`✅ player_sessions migrated (${rows.length})`);
  }
  if (await tableExists(conn,'player_answers')) {
    const [rows] = await conn.query('SELECT * FROM player_answers');
    for (const r of rows) {
      if (!DRY) await conn.query(
        `INSERT INTO player_answers (id,session_id,question_id,item_id,option_id,answer_text,is_correct,option_ids,answered_at)
         VALUES (?,?,?,?,?,?,?,?,?)
         ON DUPLICATE KEY UPDATE is_correct=VALUES(is_correct)`,
        [r.id, r.session_id, r.question_id||null, null, r.option_id||null, r.answer_text||null, r.is_correct?1:0, r.option_ids||null, r.answered_at||r.created_at||null]
      );
    }
    console.log(`✅ player_answers migrated (${rows.length})`);
  }

  // 9) Migrate per-game content tables -> game_items (generic)
  const contentMap = [
    ['crossword_words','crossword_word', (r)=>({word_text:r.word_text,clue:r.clue,direction:r.direction,start_row:r.start_row,start_col:r.start_col,points:r.points})],
    ['wordsearch_words','wordsearch_word', (r)=>({word_text:r.word_text,points:r.points})],
    ['memory_tiles','memory_tile', (r)=>({tile_image_url:r.tile_image_url,tile_label:r.tile_label,pair_index:r.pair_index})],
    ['soundify_songs','soundify_song', (r)=>({title:r.title,artist:r.artist,audio_url:r.audio_url,option_1:r.option_1,option_2:r.option_2,option_3:r.option_3,option_4:r.option_4,correct_option:r.correct_option})],
    ['spin_segments','spin_segment', (r)=>({label:r.label,color:r.color,probability:r.probability,prize_description:r.prize_description,coupon_code:r.coupon_code,segment_type:r.segment_type,icon:r.icon,image_url:r.image_url,weight:r.weight})],
    ['typer_words','typer_word', (r)=>({word_text:r.word_text})],
    ['wordscramble_words','wordscramble_word', (r)=>({word_text:r.word_text,hint:r.hint})],
  ];
  for (const [table, itemType, mapper] of contentMap) {
    if (!(await tableExists(conn, table))) continue;
    const [rows] = await conn.query(`SELECT * FROM \`${table}\``);
    for (const r of rows) {
      if (!DRY) await conn.query(
        `INSERT INTO game_items (game_id,item_type,position,text_1,image_url,data,created_at)
         VALUES (?,?,?,?,?,?,?)
         ON DUPLICATE KEY UPDATE data=VALUES(data)`,
        [r.game_id, itemType, r.word_order ?? r.tile_order ?? r.position ?? r.id ?? 0,
         r.word_text || r.title || r.label || r.tile_label || null,
         r.tile_image_url || r.image_url || r.audio_url || null,
         JSON.stringify(mapper(r)), r.created_at || null]
      );
    }
    console.log(`✅ ${table} -> game_items (${rows.length})`);
  }

  // 10) form_fields
  if (await tableExists(conn,'form_fields')) {
    const [rows] = await conn.query('SELECT * FROM form_fields');
    for (const r of rows) {
      if (!DRY) await conn.query(
        `INSERT INTO form_fields (id,game_id,field_label,field_type,field_options,is_required,position)
         VALUES (?,?,?,?,?,?,?)
         ON DUPLICATE KEY UPDATE field_label=VALUES(field_label)`,
        [r.id, r.game_id, r.field_label, r.field_type, r.field_options||null, r.is_required?1:0, r.field_order ?? r.position ?? 0]
      );
    }
    console.log(`✅ form_fields migrated (${rows.length})`);
  }

  console.log('\nMigration pass complete.');
  console.log('NOTE: Per-game score/progress tables and some game-specific content tables may need additional mapping.');
  console.log('Legacy tables were NOT dropped. Verify, then switch code to new schema table-group by table-group.');
  await conn.end();
}

main().catch(e => { console.error('Migration failed:', e); process.exit(1); });
