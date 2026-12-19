/**
 * Versioned, idempotent DB migrations. Runs on every deploy (CLI) and on every
 * server start. Each migration runs once, tracked in `schema_migrations`.
 *
 *   node apps/backend/config/dbMigrations.js
 */
const path = require('path');
const fs = require('fs');
const { spawnSync } = require('child_process');
for (const p of [path.join(__dirname, '../.env'), path.join(__dirname, '../../../.env')]) {
  if (fs.existsSync(p)) require('dotenv').config({ path: p });
}
const mysql = require('mysql2/promise');

async function tableExists(c, name) {
  const [r] = await c.query(
    'SELECT 1 FROM information_schema.tables WHERE table_schema = DATABASE() AND table_name = ? LIMIT 1', [name]);
  return r.length > 0;
}
async function indexExists(c, table, index) {
  const [r] = await c.query(
    'SELECT 1 FROM information_schema.statistics WHERE table_schema = DATABASE() AND table_name = ? AND index_name = ? LIMIT 1',
    [table, index]);
  return r.length > 0;
}

const MIGRATIONS = [
  {
    name: '001_optimized_schema_and_data',
    async up(c) {
      const hasPlayers = await tableExists(c, 'players');
      let rows = 0;
      if (hasPlayers) { const [[x]] = await c.query('SELECT COUNT(*) AS n FROM players'); rows = x.n; }
      if (hasPlayers && rows > 0) { console.log('  players already populated - data copy not needed'); return; }
      if (hasPlayers && !(await tableExists(c, 'promo_players'))) return;
      console.log('  running scripts/migrate-to-optimized-db.js ...');
      const r = spawnSync(process.execPath,
        [path.join(__dirname, '../scripts/migrate-to-optimized-db.js')],
        { stdio: 'inherit', env: process.env });
      if (r.status !== 0) throw new Error('optimized data migration failed (exit ' + r.status + ')');
    },
  },
  {
    name: '002_wallet_session_type_unique',
    async up(c) {
      if (!(await tableExists(c, 'wallet_transactions'))) throw new Error('wallet_transactions missing');
      const [dups] = await c.query(
        `SELECT session_id, type, COUNT(*) AS n FROM wallet_transactions
         WHERE session_id IS NOT NULL GROUP BY session_id, type HAVING COUNT(*) > 1`);
      if (dups.length) throw new Error('duplicate (session_id,type) rows exist: ' + JSON.stringify(dups.slice(0, 5)));
      if (await indexExists(c, 'wallet_transactions', 'uk_wallet_transactions_level'))
        await c.query('ALTER TABLE wallet_transactions DROP INDEX uk_wallet_transactions_level');
      if (!(await indexExists(c, 'wallet_transactions', 'uk_wallet_session_type')))
        await c.query('ALTER TABLE wallet_transactions ADD UNIQUE KEY uk_wallet_session_type (session_id, type)');
    },
  },
  {
    name: '003_game_settings_and_remaining_optimized_tables',
    async up(c) {
      let need = !(await tableExists(c, 'game_settings'));
      if (!need) { const [[x]] = await c.query('SELECT COUNT(*) AS n FROM game_settings'); need = x.n === 0; }
      if (!need) { console.log('  game_settings already populated'); return; }
      console.log('  running optimized migration (players/wallet sections skipped) ...');
      const r = spawnSync(process.execPath,
        [path.join(__dirname, '../scripts/migrate-to-optimized-db.js')],
        { stdio: 'inherit', env: { ...process.env, SKIP_PLAYERS_WALLET: '1' } });
      if (r.status !== 0) throw new Error('optimized migration failed (exit ' + r.status + ')');
      if (!(await tableExists(c, 'game_settings'))) throw new Error('game_settings still missing after migration');
    },
  },
  {
    name: '004_spin_segments_probability',
    async up(c) {
      if (!(await tableExists(c, 'spin_segments'))) return;
      const [r] = await c.query("SHOW COLUMNS FROM spin_segments LIKE 'probability'");
      if (!r.length) await c.query('ALTER TABLE spin_segments ADD COLUMN probability DECIMAL(6,3) NULL');
    },
  },
];

async function runMigrations() {
  const c = await mysql.createConnection({
    host: process.env.DB_HOST, port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER, password: process.env.DB_PASSWORD, database: process.env.DB_NAME,
  });
  try {
    const [[lock]] = await c.query("SELECT GET_LOCK('promogames_migrations', 120) AS got");
    if (!lock.got) throw new Error('could not acquire migration lock');
    await c.query(`CREATE TABLE IF NOT EXISTS schema_migrations (
      name VARCHAR(100) NOT NULL PRIMARY KEY,
      applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
    const [done] = await c.query('SELECT name FROM schema_migrations');
    const applied = new Set(done.map(r => r.name));
    for (const m of MIGRATIONS) {
      if (applied.has(m.name)) continue;
      console.log('>> migration ' + m.name);
      await m.up(c);
      await c.query('INSERT INTO schema_migrations (name) VALUES (?)', [m.name]);
      console.log('OK migration ' + m.name);
    }
    console.log('DB migrations up to date');
  } finally {
    try { await c.query("SELECT RELEASE_LOCK('promogames_migrations')"); } catch (_) {}
    await c.end();
  }
}

module.exports = { runMigrations };
if (require.main === module) {
  runMigrations().then(() => process.exit(0)).catch(e => { console.error('migration failed:', e.message); process.exit(1); });
}
