-- Compatibility views: expose legacy table/column names over the optimized schema.
-- This lets existing code keep working while the source of truth is the new schema.
-- Apply AFTER optimized_schema.sql + data migration.
-- NOTE: views are read-friendly; writes to complex views may not work in MySQL.
-- For full cutover, port routes to new tables table-group by table-group.

-- clients: 1:1
CREATE OR REPLACE VIEW clients_compat AS
SELECT id, company_name, slug, contact_name, email, phone, address, logo_url, notes, created_by, created_at, updated_at
FROM clients;

-- questions: map new names -> legacy names
CREATE OR REPLACE VIEW questions_legacy AS
SELECT
  id,
  game_id,
  question_text,
  image_url AS question_image_url,
  question_type,
  JSON_UNQUOTE(JSON_EXTRACT(style,'$.question_color')) AS question_color,
  position AS question_order,
  JSON_EXTRACT(style,'$.num_options') AS num_options,
  expected_answer AS answer_text,
  JSON_UNQUOTE(JSON_EXTRACT(style,'$.question_bg_image_url')) AS question_bg_image_url,
  JSON_UNQUOTE(JSON_EXTRACT(sounds,'$.sound_neutral_id')) AS sound_neutral_id,
  JSON_UNQUOTE(JSON_EXTRACT(style,'$.overlay_animation_in')) AS overlay_animation_in,
  JSON_UNQUOTE(JSON_EXTRACT(style,'$.overlay_animation_out')) AS overlay_animation_out,
  JSON_UNQUOTE(JSON_EXTRACT(style,'$.overlay_idle_time')) AS overlay_idle_time
FROM questions;

-- options: map new names -> legacy names
CREATE OR REPLACE VIEW options_legacy AS
SELECT
  id,
  question_id,
  option_text,
  image_url AS option_image_url,
  is_correct,
  position AS option_order,
  JSON_UNQUOTE(JSON_EXTRACT(style,'$.option_overlay_image_url')) AS option_overlay_image_url,
  JSON_UNQUOTE(JSON_EXTRACT(style,'$.option_color')) AS option_color,
  JSON_UNQUOTE(JSON_EXTRACT(style,'$.option_text_color')) AS option_text_color
FROM options;

-- form_fields: position -> field_order
CREATE OR REPLACE VIEW form_fields_legacy AS
SELECT id, game_id, field_label, field_type, field_options, is_required, position AS field_order
FROM form_fields;

-- player_sessions: expose legacy utm columns
CREATE OR REPLACE VIEW player_sessions_legacy AS
SELECT
  id, game_id, session_token, player_id, device_id, referred_by, score, total_scoreable,
  completed, pc_awarded, email_sent, source_type,
  player_data, selected_question_ids, completed_at, created_at,
  JSON_UNQUOTE(JSON_EXTRACT(utm,'$.utm_source')) AS utm_source,
  JSON_UNQUOTE(JSON_EXTRACT(utm,'$.utm_medium')) AS utm_medium,
  JSON_UNQUOTE(JSON_EXTRACT(utm,'$.utm_campaign')) AS utm_campaign,
  JSON_UNQUOTE(JSON_EXTRACT(utm,'$.utm_content')) AS utm_content,
  JSON_UNQUOTE(JSON_EXTRACT(utm,'$.utm_term')) AS utm_term,
  JSON_UNQUOTE(JSON_EXTRACT(utm,'$.gclid')) AS gclid,
  JSON_UNQUOTE(JSON_EXTRACT(utm,'$.fbclid')) AS fbclid
FROM player_sessions;

-- player_answers: keep shape
CREATE OR REPLACE VIEW player_answers_legacy AS
SELECT id, session_id, question_id, option_id, answer_text, is_correct, option_ids,
       JSON_UNQUOTE(JSON_EXTRACT(option_ids,'$[0]')) AS _first_option, answered_at, answered_at AS created_at,
       NULL AS question_type
FROM player_answers;

-- games: expose legacy category + game_type
CREATE OR REPLACE VIEW games_legacy AS
SELECT
  g.id, g.name, g.name AS game_name, g.client_id,
  COALESCE(gt.code, 'quiz') AS category,
  COALESCE(gt.code, 'quiz') AS game_type,
  g.slug, g.description, g.thumbnail_url, g.intro_video_url,
  g.status, g.is_active, g.show_in_play_page, g.show_in_hero_page, g.force_login,
  g.template_id, g.parent_game_id, g.testing_started_at,
  g.created_by, g.updated_by, g.created_at, g.updated_at
FROM games g
LEFT JOIN game_types gt ON gt.id = g.game_type_id;
