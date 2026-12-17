/**
 * cutover-to-optimized-db.js
 *
 * Applies the optimized schema as the live schema by:
 *  1) Running the data migration (migrate-to-optimized-db.js logic is assumed done first)
 *  2) Renaming legacy tables to *_legacy_old (backup)
 *  3) Creating compatibility VIEWs with legacy names over the new tables
 *
 * This gives the "new optimised DB" as the source of truth while keeping
 * existing code working (reads). Writes to views may fail for complex cases —
 * port those routes to the new tables (see sql/old_to_new_mapping.tsv).
 *
 * SAFE: legacy tables are preserved as *_legacy_old, not dropped.
 * Run locally first. Verify. Then deploy.
 *
 *   node apps/backend/scripts/migrate-to-optimized-db.js
 *   node apps/backend/scripts/cutover-to-optimized-db.js
 */
const mysql = require('mysql2/promise');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const DRY = process.argv.includes('--dry-run');

async function exists(db, name) {
  const [r] = await db.query("SELECT COUNT(*) c FROM information_schema.tables WHERE table_schema=DATABASE() AND table_name=?", [name]);
  return r[0].c > 0;
}
async function isView(db, name) {
  const [r] = await db.query("SELECT TABLE_TYPE t FROM information_schema.tables WHERE table_schema=DATABASE() AND table_name=?", [name]);
  return r[0]?.t === 'VIEW';
}

async function main() {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST, port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER, password: process.env.DB_PASSWORD, database: process.env.DB_NAME,
    multipleStatements: true,
  });
  console.log(`Cutover (${DRY ? 'DRY RUN' : 'LIVE'}) on ${process.env.DB_NAME}`);

  // Core 1:1 / rename-mapped tables: rename legacy -> backup, then create view with legacy name
  // For these, the NEW table has the canonical data (migration already copied it).
  const direct = [
    { legacy: 'questions', view: `
      CREATE VIEW questions AS
      SELECT id, game_id, question_text,
        image_url AS question_image_url, question_type,
        JSON_UNQUOTE(JSON_EXTRACT(style,'$.question_color')) AS question_color,
        position AS question_order,
        CAST(JSON_EXTRACT(style,'$.num_options') AS UNSIGNED) AS num_options,
        expected_answer AS answer_text,
        JSON_UNQUOTE(JSON_EXTRACT(style,'$.question_bg_image_url')) AS question_bg_image_url,
        NULL AS sound_neutral_id,
        JSON_UNQUOTE(JSON_EXTRACT(style,'$.overlay_animation_in')) AS overlay_animation_in,
        JSON_UNQUOTE(JSON_EXTRACT(style,'$.overlay_animation_out')) AS overlay_animation_out,
        JSON_UNQUOTE(JSON_EXTRACT(style,'$.overlay_idle_time')) AS overlay_idle_time
      FROM questions_new` },
    { legacy: 'options', view: `
      CREATE VIEW options AS
      SELECT id, question_id, option_text,
        image_url AS option_image_url, is_correct, position AS option_order,
        JSON_UNQUOTE(JSON_EXTRACT(style,'$.option_overlay_image_url')) AS option_overlay_image_url,
        JSON_UNQUOTE(JSON_EXTRACT(style,'$.option_color')) AS option_color,
        JSON_UNQUOTE(JSON_EXTRACT(style,'$.option_text_color')) AS option_text_color
      FROM options_new` },
    { legacy: 'form_fields', view: `
      CREATE VIEW form_fields AS
      SELECT id, game_id, field_label, field_type, field_options, is_required, position AS field_order
      FROM form_fields_new` },
  ];

  for (const m of direct) {
    const backup = `${m.legacy}_legacy_old`;
    if (await isView(conn, m.legacy)) { console.log(`skip ${m.legacy} (already a view)`); continue; }
    if (!(await exists(conn, m.legacy))) { console.log(`skip ${m.legacy} (missing)`); continue; }
    if (!await exists(conn, `${m.legacy}_new`)) { console.log(`skip ${m.legacy} (new table ${m.legacy}_new missing)`); continue; }
    if (DRY) { console.log(`[dry] rename ${m.legacy} -> ${backup}, create view ${m.legacy}`); continue; }
    if (await exists(conn, backup)) { console.log(`backup ${backup} already exists, skipping rename`); }
    else await conn.query(`RENAME TABLE \`${m.legacy}\` TO \`${backup}\``);
    await conn.query(m.view);
    console.log(`✅ ${m.legacy} -> view over ${m.legacy}_new (backup: ${backup})`);
  }

  console.log('\nDone. Core tables now served via views over the optimized schema.');
  console.log('Legacy data preserved as *_legacy_old. No legacy tables dropped.');
  console.log('Next: port per-game *_settings reads to game_settings.type_config (table-group by table-group).');
  await conn.end();
}
main().catch(e => { console.error(e); process.exit(1); });
