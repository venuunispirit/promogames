# DB migration (legacy -> optimized)

Source of truth for the new schema: `db optimisation.xlsx` (in `Migrated/`).

## What changes
- Legacy: ~109 tables / 2687 cols (many per-game `*_settings` tables, per-game content/score tables).
- Optimized: 33 tables / 309 cols (shared `game_settings`, `game_items`, `player_scores`, `game_types`, unified `users`/`auth_tokens`, JSON for type-specific config). See `optimized_schema.sql`.

## Files
- `optimized_schema.sql` – target schema (new tables).
- `old_to_new_mapping.tsv` – legacy table -> new table mapping.
- `flat_view.sql` – reporting view (flat rows like the sheet).
- `compat_views.sql` – compatibility views mapping new column names back to legacy names (for reference/cutover).
- `../scripts/migrate-to-optimized-db.js` – copies data from legacy tables into optimized tables (NON-destructive, keeps legacy tables).
- `../scripts/cutover-to-optimized-db.js` – optional rename+view swap for core tables (keeps backups as `*_legacy_old`).

## Safe deploy order (local first)
1. Backup the DB.
2. `node apps/backend/scripts/migrate-to-optimized-db.js --dry-run` (review)
3. `node apps/backend/scripts/migrate-to-optimized-db.js`
4. Verify row counts + app behavior locally.
5. (Optional, staged) run `cutover-to-optimized-db.js` for core tables, verify.
6. Port routes table-group by table-group to the new schema (keep API responses the same so UI doesn't break).
7. Only after full local verification, deploy to Oracle and run the same migration there.
8. Drop legacy `*_legacy_old` tables only after confidence.

## Rules
- No git push until local verification is complete.
- Do not expose answer keys/correct options to the frontend; grading stays server-side.
- Keep UI/API response shapes stable while switching DB.
