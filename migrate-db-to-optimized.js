/**
 * Root migration entrypoint for server use.
 *
 * Usage:
 *   node migrate-db-to-optimized.js            # apply schema + migrate data
 *   node migrate-db-to-optimized.js --dry-run  # preview only
 *   node migrate-db-to-optimized.js --cutover  # also apply compat views / cutover
 */
const { spawnSync } = require('child_process');
const path = require('path');

const args = process.argv.slice(2);
const dry = args.includes('--dry-run');
const cutover = args.includes('--cutover');

function run(script, extra = []) {
  const r = spawnSync(process.execPath, [script, ...extra], {
    cwd: __dirname,
    stdio: 'inherit',
    env: process.env,
  });
  if (r.status !== 0) process.exit(r.status || 1);
}

const migrate = path.join('apps', 'backend', 'scripts', 'migrate-to-optimized-db.js');
const cut = path.join('apps', 'backend', 'scripts', 'cutover-to-optimized-db.js');

console.log('PromoGames DB migration (Excel-optimised schema)');
run(migrate, dry ? ['--dry-run'] : []);
if (cutover) run(cut, dry ? ['--dry-run'] : []);
console.log('Done.');
