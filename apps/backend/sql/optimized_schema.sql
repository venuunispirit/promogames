-- PromoGames OPTIMIZED schema (proposed)
-- Generated from Migrated/db optimisation.xlsx (Schema Details sheet)
-- This is the TARGET schema. Use scripts/migrate-to-optimized-db.js to migrate data from legacy tables.
-- Do NOT drop legacy tables until migration is verified.

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- Identity :: users
CREATE TABLE IF NOT EXISTS `users` (
  `id` INT UNSIGNED AUTO_INCREMENT NOT NULL,
  `name` VARCHAR(100) DEFAULT NULL,
  `email` VARCHAR(150) DEFAULT NULL,
  `phone` VARCHAR(20) DEFAULT NULL,
  `password_hash` VARCHAR(255) DEFAULT NULL,
  `role` ENUM('admin','team','business_developer','business_owner') DEFAULT NULL,
  `permissions` JSON DEFAULT NULL,
  `is_active` TINYINT(1) DEFAULT 0,
  `created_by` INT UNSIGNED DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_users_email` (`email`),
  KEY `idx_users_role` (`role`),
  CONSTRAINT `fk_users_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Identity :: clients
CREATE TABLE IF NOT EXISTS `clients` (
  `id` INT UNSIGNED AUTO_INCREMENT NOT NULL,
  `company_name` VARCHAR(255) DEFAULT NULL,
  `slug` VARCHAR(255) DEFAULT NULL,
  `contact_name` VARCHAR(255) DEFAULT NULL,
  `email` VARCHAR(150) DEFAULT NULL,
  `phone` VARCHAR(50) DEFAULT NULL,
  `address` TEXT DEFAULT NULL,
  `logo_url` VARCHAR(500) DEFAULT NULL,
  `notes` TEXT DEFAULT NULL,
  `created_by` INT UNSIGNED DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_clients_slug` (`slug`),
  CONSTRAINT `fk_clients_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Identity :: business_owners
CREATE TABLE IF NOT EXISTS `business_owners` (
  `user_id` INT UNSIGNED NOT NULL,
  `client_id` INT UNSIGNED DEFAULT NULL,
  `parent_id` INT UNSIGNED DEFAULT NULL,
  `business_name` VARCHAR(255) DEFAULT NULL,
  `pincode` VARCHAR(10) DEFAULT NULL,
  `latitude` DECIMAL(9,6) DEFAULT NULL,
  `longitude` DECIMAL(9,6) DEFAULT NULL,
  PRIMARY KEY (`user_id`),
  CONSTRAINT `fk_business_owners_user_id` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  CONSTRAINT `fk_business_owners_client_id` FOREIGN KEY (`client_id`) REFERENCES `clients` (`id`),
  CONSTRAINT `fk_business_owners_parent_id` FOREIGN KEY (`parent_id`) REFERENCES `business_owners` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Games :: game_types
CREATE TABLE IF NOT EXISTS `game_types` (
  `id` SMALLINT UNSIGNED AUTO_INCREMENT NOT NULL,
  `code` VARCHAR(40) DEFAULT NULL,
  `name` VARCHAR(100) DEFAULT NULL,
  `family` ENUM('question','arcade','puzzle','board','spin','spotreg') DEFAULT NULL,
  `config_schema` JSON DEFAULT NULL,
  `is_active` TINYINT(1) DEFAULT 0,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_game_types_code` (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Games :: games
CREATE TABLE IF NOT EXISTS `games` (
  `id` INT UNSIGNED AUTO_INCREMENT NOT NULL,
  `client_id` INT UNSIGNED DEFAULT NULL,
  `game_type_id` SMALLINT UNSIGNED DEFAULT NULL,
  `template_id` INT UNSIGNED DEFAULT NULL,
  `parent_game_id` INT UNSIGNED DEFAULT NULL,
  `name` VARCHAR(255) DEFAULT NULL,
  `slug` VARCHAR(255) DEFAULT NULL,
  `description` TEXT DEFAULT NULL,
  `thumbnail_url` VARCHAR(500) DEFAULT NULL,
  `intro_video_url` VARCHAR(500) DEFAULT NULL,
  `status` ENUM('development','testing','live') DEFAULT NULL,
  `is_active` TINYINT(1) DEFAULT 0,
  `show_in_play_page` TINYINT(1) DEFAULT 0,
  `show_in_hero_page` TINYINT(1) DEFAULT 0,
  `force_login` TINYINT(1) DEFAULT 0,
  `testing_started_at` DATETIME DEFAULT NULL,
  `created_by` INT UNSIGNED DEFAULT NULL,
  `updated_by` INT UNSIGNED DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_games_slug` (`slug`),
  KEY `idx_games_status` (`status`),
  CONSTRAINT `fk_games_client_id` FOREIGN KEY (`client_id`) REFERENCES `clients` (`id`),
  CONSTRAINT `fk_games_game_type_id` FOREIGN KEY (`game_type_id`) REFERENCES `game_types` (`id`),
  CONSTRAINT `fk_games_template_id` FOREIGN KEY (`template_id`) REFERENCES `templates` (`id`),
  CONSTRAINT `fk_games_parent_game_id` FOREIGN KEY (`parent_game_id`) REFERENCES `games` (`id`),
  CONSTRAINT `fk_games_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`),
  CONSTRAINT `fk_games_updated_by` FOREIGN KEY (`updated_by`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Games :: game_settings
CREATE TABLE IF NOT EXISTS `game_settings` (
  `game_id` INT UNSIGNED NOT NULL,
  `primary_color` VARCHAR(20) DEFAULT NULL,
  `bg_color` VARCHAR(20) DEFAULT NULL,
  `font_family` VARCHAR(100) DEFAULT NULL,
  `bg_image_url` VARCHAR(500) DEFAULT NULL,
  `logo_url` VARCHAR(500) DEFAULT NULL,
  `thankyou_bg_image_url` VARCHAR(500) DEFAULT NULL,
  `heading_1` VARCHAR(500) DEFAULT NULL,
  `heading_2` VARCHAR(500) DEFAULT NULL,
  `heading_3` VARCHAR(500) DEFAULT NULL,
  `description_text` TEXT DEFAULT NULL,
  `intro_text` TEXT DEFAULT NULL,
  `outro_text` TEXT DEFAULT NULL,
  `thankyou_subtitle` TEXT DEFAULT NULL,
  `meta_description` TEXT DEFAULT NULL,
  `terms_enabled` TINYINT(1) DEFAULT 0,
  `terms_text` TEXT DEFAULT NULL,
  `terms_url` VARCHAR(500) DEFAULT NULL,
  `redirect_url` VARCHAR(500) DEFAULT NULL,
  `redirect_delay` SMALLINT DEFAULT NULL,
  `redirect_open_new_tab` TINYINT(1) DEFAULT 0,
  `show_timer` TINYINT(1) DEFAULT 0,
  `time_limit_seconds` INT DEFAULT NULL,
  `difficulty` VARCHAR(20) DEFAULT NULL,
  `text_colors` JSON DEFAULT NULL,
  `buttons` JSON DEFAULT NULL,
  `sounds` JSON DEFAULT NULL,
  `type_config` JSON DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`game_id`),
  CONSTRAINT `fk_game_settings_game_id` FOREIGN KEY (`game_id`) REFERENCES `games` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Games :: game_items
CREATE TABLE IF NOT EXISTS `game_items` (
  `id` BIGINT UNSIGNED AUTO_INCREMENT NOT NULL,
  `game_id` INT UNSIGNED DEFAULT NULL,
  `item_type` VARCHAR(30) DEFAULT NULL,
  `position` INT DEFAULT NULL,
  `text_1` VARCHAR(500) DEFAULT NULL,
  `text_2` VARCHAR(500) DEFAULT NULL,
  `image_url` VARCHAR(500) DEFAULT NULL,
  `media_id` INT UNSIGNED DEFAULT NULL,
  `data` JSON DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_game_items_game_id` FOREIGN KEY (`game_id`) REFERENCES `games` (`id`),
  CONSTRAINT `fk_game_items_media_id` FOREIGN KEY (`media_id`) REFERENCES `media_assets` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Games :: questions
CREATE TABLE IF NOT EXISTS `questions` (
  `id` INT UNSIGNED AUTO_INCREMENT NOT NULL,
  `game_id` INT UNSIGNED DEFAULT NULL,
  `question_type` VARCHAR(50) DEFAULT NULL,
  `question_text` TEXT DEFAULT NULL,
  `image_url` VARCHAR(500) DEFAULT NULL,
  `position` INT DEFAULT NULL,
  `expected_answer` VARCHAR(500) DEFAULT NULL,
  `comparison_type` VARCHAR(20) DEFAULT NULL,
  `style` JSON DEFAULT NULL,
  `sounds` JSON DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_questions_game_id` (`game_id`),
  CONSTRAINT `fk_questions_game_id` FOREIGN KEY (`game_id`) REFERENCES `games` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Games :: options
CREATE TABLE IF NOT EXISTS `options` (
  `id` INT UNSIGNED AUTO_INCREMENT NOT NULL,
  `question_id` INT UNSIGNED DEFAULT NULL,
  `option_text` VARCHAR(500) DEFAULT NULL,
  `image_url` VARCHAR(500) DEFAULT NULL,
  `is_correct` TINYINT(1) DEFAULT 0,
  `position` INT DEFAULT NULL,
  `style` JSON DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_options_question_id` (`question_id`),
  CONSTRAINT `fk_options_question_id` FOREIGN KEY (`question_id`) REFERENCES `questions` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Games :: form_fields
CREATE TABLE IF NOT EXISTS `form_fields` (
  `id` INT UNSIGNED AUTO_INCREMENT NOT NULL,
  `game_id` INT UNSIGNED DEFAULT NULL,
  `field_label` VARCHAR(255) DEFAULT NULL,
  `field_type` VARCHAR(50) DEFAULT NULL,
  `field_options` JSON DEFAULT NULL,
  `is_required` TINYINT(1) DEFAULT 0,
  `position` INT DEFAULT NULL,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_form_fields_game_id` FOREIGN KEY (`game_id`) REFERENCES `games` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Games :: templates
CREATE TABLE IF NOT EXISTS `templates` (
  `id` INT UNSIGNED AUTO_INCREMENT NOT NULL,
  `client_id` INT UNSIGNED DEFAULT NULL,
  `name` VARCHAR(255) DEFAULT NULL,
  `is_default` TINYINT(1) DEFAULT 0,
  `config_json` JSON DEFAULT NULL,
  `preview_image_url` VARCHAR(500) DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT NULL,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_templates_client_id` FOREIGN KEY (`client_id`) REFERENCES `clients` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Games :: media_assets
CREATE TABLE IF NOT EXISTS `media_assets` (
  `id` INT UNSIGNED AUTO_INCREMENT NOT NULL,
  `client_id` INT UNSIGNED DEFAULT NULL,
  `game_id` INT UNSIGNED DEFAULT NULL,
  `kind` ENUM('sound','image','video','brick_image') DEFAULT NULL,
  `sound_type` VARCHAR(30) DEFAULT NULL,
  `name` VARCHAR(255) DEFAULT NULL,
  `url` VARCHAR(500) DEFAULT NULL,
  `sort_order` INT DEFAULT NULL,
  `is_active` TINYINT(1) DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_media_assets_kind` (`kind`),
  CONSTRAINT `fk_media_assets_client_id` FOREIGN KEY (`client_id`) REFERENCES `clients` (`id`),
  CONSTRAINT `fk_media_assets_game_id` FOREIGN KEY (`game_id`) REFERENCES `games` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Games :: game_email_templates
CREATE TABLE IF NOT EXISTS `game_email_templates` (
  `game_id` INT UNSIGNED NOT NULL,
  `sender_name` VARCHAR(150) DEFAULT NULL,
  `sender_email` VARCHAR(150) DEFAULT NULL,
  `subject` VARCHAR(255) DEFAULT NULL,
  `header_color` VARCHAR(20) DEFAULT NULL,
  `header_text` VARCHAR(255) DEFAULT NULL,
  `body_html` MEDIUMTEXT DEFAULT NULL,
  `footer_text` VARCHAR(500) DEFAULT NULL,
  `is_enabled` TINYINT(1) DEFAULT 0,
  PRIMARY KEY (`game_id`),
  CONSTRAINT `fk_game_email_templates_game_id` FOREIGN KEY (`game_id`) REFERENCES `games` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Players :: players
CREATE TABLE IF NOT EXISTS `players` (
  `id` INT UNSIGNED AUTO_INCREMENT NOT NULL,
  `username` VARCHAR(50) DEFAULT NULL,
  `username_changed_at` DATETIME DEFAULT NULL,
  `name` VARCHAR(100) DEFAULT NULL,
  `email` VARCHAR(150) DEFAULT NULL,
  `whatsapp` VARCHAR(20) DEFAULT NULL,
  `dob` DATE DEFAULT NULL,
  `city` VARCHAR(100) DEFAULT NULL,
  `pincode` VARCHAR(10) DEFAULT NULL,
  `avatar_id` VARCHAR(50) DEFAULT NULL,
  `pc_balance` INT DEFAULT NULL,
  `profile_complete` TINYINT(1) DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_players_username` (`username`),
  UNIQUE KEY `uk_players_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Players :: player_sessions
CREATE TABLE IF NOT EXISTS `player_sessions` (
  `id` BIGINT UNSIGNED AUTO_INCREMENT NOT NULL,
  `game_id` INT UNSIGNED DEFAULT NULL,
  `player_id` INT UNSIGNED DEFAULT NULL,
  `session_token` VARCHAR(255) DEFAULT NULL,
  `device_id` VARCHAR(255) DEFAULT NULL,
  `referred_by` INT UNSIGNED DEFAULT NULL,
  `score` INT DEFAULT NULL,
  `total_scoreable` INT DEFAULT NULL,
  `completed` TINYINT(1) DEFAULT 0,
  `pc_awarded` TINYINT(1) DEFAULT 0,
  `email_sent` TINYINT(1) DEFAULT 0,
  `source_type` VARCHAR(20) DEFAULT NULL,
  `utm` JSON DEFAULT NULL,
  `player_data` JSON DEFAULT NULL,
  `selected_question_ids` JSON DEFAULT NULL,
  `completed_at` TIMESTAMP DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_player_sessions_session_token` (`session_token`),
  KEY `idx_player_sessions_game_id` (`game_id`),
  CONSTRAINT `fk_player_sessions_game_id` FOREIGN KEY (`game_id`) REFERENCES `games` (`id`),
  CONSTRAINT `fk_player_sessions_player_id` FOREIGN KEY (`player_id`) REFERENCES `players` (`id`),
  CONSTRAINT `fk_player_sessions_referred_by` FOREIGN KEY (`referred_by`) REFERENCES `players` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Players :: player_answers
CREATE TABLE IF NOT EXISTS `player_answers` (
  `id` BIGINT UNSIGNED AUTO_INCREMENT NOT NULL,
  `session_id` BIGINT UNSIGNED DEFAULT NULL,
  `question_id` INT UNSIGNED DEFAULT NULL,
  `item_id` BIGINT UNSIGNED DEFAULT NULL,
  `option_id` INT UNSIGNED DEFAULT NULL,
  `answer_text` VARCHAR(500) DEFAULT NULL,
  `is_correct` TINYINT(1) DEFAULT 0,
  `option_ids` JSON DEFAULT NULL,
  `answered_at` TIMESTAMP DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_player_answers_session_id` (`session_id`),
  CONSTRAINT `fk_player_answers_session_id` FOREIGN KEY (`session_id`) REFERENCES `player_sessions` (`id`),
  CONSTRAINT `fk_player_answers_question_id` FOREIGN KEY (`question_id`) REFERENCES `questions` (`id`),
  CONSTRAINT `fk_player_answers_item_id` FOREIGN KEY (`item_id`) REFERENCES `game_items` (`id`),
  CONSTRAINT `fk_player_answers_option_id` FOREIGN KEY (`option_id`) REFERENCES `options` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Players :: player_scores
CREATE TABLE IF NOT EXISTS `player_scores` (
  `id` BIGINT UNSIGNED AUTO_INCREMENT NOT NULL,
  `session_id` BIGINT UNSIGNED DEFAULT NULL,
  `game_id` INT UNSIGNED DEFAULT NULL,
  `player_id` INT UNSIGNED DEFAULT NULL,
  `item_id` BIGINT UNSIGNED DEFAULT NULL,
  `score` INT DEFAULT NULL,
  `completed` TINYINT(1) DEFAULT 0,
  `metrics` JSON DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_player_scores_score` (`score`),
  CONSTRAINT `fk_player_scores_session_id` FOREIGN KEY (`session_id`) REFERENCES `player_sessions` (`id`),
  CONSTRAINT `fk_player_scores_game_id` FOREIGN KEY (`game_id`) REFERENCES `games` (`id`),
  CONSTRAINT `fk_player_scores_player_id` FOREIGN KEY (`player_id`) REFERENCES `players` (`id`),
  CONSTRAINT `fk_player_scores_item_id` FOREIGN KEY (`item_id`) REFERENCES `game_items` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Players :: player_game_stats
CREATE TABLE IF NOT EXISTS `player_game_stats` (
  `player_id` INT UNSIGNED NOT NULL,
  `game_id` INT UNSIGNED NOT NULL,
  `best_score` INT DEFAULT NULL,
  `plays` INT DEFAULT NULL,
  `updated_at` TIMESTAMP DEFAULT NULL,
  PRIMARY KEY (`player_id`, `game_id`),
  CONSTRAINT `fk_player_game_stats_player_id` FOREIGN KEY (`player_id`) REFERENCES `players` (`id`),
  CONSTRAINT `fk_player_game_stats_game_id` FOREIGN KEY (`game_id`) REFERENCES `games` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Players :: multiplayer_rooms
CREATE TABLE IF NOT EXISTS `multiplayer_rooms` (
  `id` INT UNSIGNED AUTO_INCREMENT NOT NULL,
  `game_id` INT UNSIGNED DEFAULT NULL,
  `room_code` VARCHAR(20) DEFAULT NULL,
  `state` JSON DEFAULT NULL,
  `status` VARCHAR(20) DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_multiplayer_rooms_room_code` (`room_code`),
  CONSTRAINT `fk_multiplayer_rooms_game_id` FOREIGN KEY (`game_id`) REFERENCES `games` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Players :: multiplayer_moves
CREATE TABLE IF NOT EXISTS `multiplayer_moves` (
  `id` BIGINT UNSIGNED AUTO_INCREMENT NOT NULL,
  `room_id` INT UNSIGNED DEFAULT NULL,
  `player_id` INT UNSIGNED DEFAULT NULL,
  `move` JSON DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT NULL,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_multiplayer_moves_room_id` FOREIGN KEY (`room_id`) REFERENCES `multiplayer_rooms` (`id`),
  CONSTRAINT `fk_multiplayer_moves_player_id` FOREIGN KEY (`player_id`) REFERENCES `players` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Rewards :: wallet_transactions
CREATE TABLE IF NOT EXISTS `wallet_transactions` (
  `id` BIGINT UNSIGNED AUTO_INCREMENT NOT NULL,
  `player_id` INT UNSIGNED DEFAULT NULL,
  `type` ENUM('earn','spend','reset','referral_bonus') DEFAULT NULL,
  `points` INT DEFAULT NULL,
  `game_id` INT UNSIGNED DEFAULT NULL,
  `session_id` BIGINT UNSIGNED DEFAULT NULL,
  `level` INT DEFAULT NULL,
  `note` VARCHAR(255) DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_wallet_transactions_level` (`level`),
  KEY `idx_wallet_transactions_player_id` (`player_id`),
  CONSTRAINT `fk_wallet_transactions_player_id` FOREIGN KEY (`player_id`) REFERENCES `players` (`id`),
  CONSTRAINT `fk_wallet_transactions_game_id` FOREIGN KEY (`game_id`) REFERENCES `games` (`id`),
  CONSTRAINT `fk_wallet_transactions_session_id` FOREIGN KEY (`session_id`) REFERENCES `player_sessions` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Rewards :: rewards
CREATE TABLE IF NOT EXISTS `rewards` (
  `id` INT UNSIGNED AUTO_INCREMENT NOT NULL,
  `client_id` INT UNSIGNED DEFAULT NULL,
  `title` VARCHAR(255) DEFAULT NULL,
  `description` TEXT DEFAULT NULL,
  `pc_cost` INT DEFAULT NULL,
  `stock` INT DEFAULT NULL,
  `is_active` TINYINT(1) DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_rewards_client_id` FOREIGN KEY (`client_id`) REFERENCES `clients` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Rewards :: redemptions
CREATE TABLE IF NOT EXISTS `redemptions` (
  `id` BIGINT UNSIGNED AUTO_INCREMENT NOT NULL,
  `redemption_type` ENUM('pc_reward','venue_offer') DEFAULT NULL,
  `player_id` INT UNSIGNED DEFAULT NULL,
  `reward_id` INT UNSIGNED DEFAULT NULL,
  `business_owner_id` INT UNSIGNED DEFAULT NULL,
  `game_id` INT UNSIGNED DEFAULT NULL,
  `session_id` BIGINT UNSIGNED DEFAULT NULL,
  `code` VARCHAR(6) DEFAULT NULL,
  `status` ENUM('pending','code_revealed','code_entered','player_confirmed','completed','rejected') DEFAULT NULL,
  `pc_spent` INT DEFAULT NULL,
  `details` JSON DEFAULT NULL,
  `actioned_by` INT UNSIGNED DEFAULT NULL,
  `actioned_at` DATETIME DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_redemptions_status` (`status`),
  CONSTRAINT `fk_redemptions_player_id` FOREIGN KEY (`player_id`) REFERENCES `players` (`id`),
  CONSTRAINT `fk_redemptions_reward_id` FOREIGN KEY (`reward_id`) REFERENCES `rewards` (`id`),
  CONSTRAINT `fk_redemptions_business_owner_id` FOREIGN KEY (`business_owner_id`) REFERENCES `business_owners` (`user_id`),
  CONSTRAINT `fk_redemptions_game_id` FOREIGN KEY (`game_id`) REFERENCES `games` (`id`),
  CONSTRAINT `fk_redemptions_session_id` FOREIGN KEY (`session_id`) REFERENCES `player_sessions` (`id`),
  CONSTRAINT `fk_redemptions_actioned_by` FOREIGN KEY (`actioned_by`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Rewards :: business_owner_games
CREATE TABLE IF NOT EXISTS `business_owner_games` (
  `id` INT UNSIGNED AUTO_INCREMENT NOT NULL,
  `business_owner_id` INT UNSIGNED DEFAULT NULL,
  `game_id` INT UNSIGNED DEFAULT NULL,
  `parent_id` INT UNSIGNED DEFAULT NULL,
  `location_name` VARCHAR(255) DEFAULT NULL,
  `reward_text` VARCHAR(500) DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT NULL,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_business_owner_games_business_owner_id` FOREIGN KEY (`business_owner_id`) REFERENCES `business_owners` (`user_id`),
  CONSTRAINT `fk_business_owner_games_game_id` FOREIGN KEY (`game_id`) REFERENCES `games` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Platform :: notifications
CREATE TABLE IF NOT EXISTS `notifications` (
  `id` BIGINT UNSIGNED AUTO_INCREMENT NOT NULL,
  `user_id` INT UNSIGNED DEFAULT NULL,
  `user_type` ENUM('player','user') DEFAULT NULL,
  `type` VARCHAR(50) DEFAULT NULL,
  `title` VARCHAR(255) DEFAULT NULL,
  `message` TEXT DEFAULT NULL,
  `link` VARCHAR(500) DEFAULT NULL,
  `read_at` DATETIME DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_notifications_user_type` (`user_type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Platform :: auth_tokens
CREATE TABLE IF NOT EXISTS `auth_tokens` (
  `id` INT UNSIGNED AUTO_INCREMENT NOT NULL,
  `kind` ENUM('otp','trusted_device') DEFAULT NULL,
  `subject` VARCHAR(150) DEFAULT NULL,
  `token` VARCHAR(255) DEFAULT NULL,
  `meta` JSON DEFAULT NULL,
  `expires_at` DATETIME DEFAULT NULL,
  `used` TINYINT(1) DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_auth_tokens_token` (`token`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Platform :: system_state
CREATE TABLE IF NOT EXISTS `system_state` (
  `key` VARCHAR(60) NOT NULL,
  `value` JSON DEFAULT NULL,
  `updated_at` TIMESTAMP DEFAULT NULL,
  PRIMARY KEY (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Platform :: bd_requests
CREATE TABLE IF NOT EXISTS `bd_requests` (
  `id` INT UNSIGNED AUTO_INCREMENT NOT NULL,
  `bd_id` INT UNSIGNED DEFAULT NULL,
  `business_name` VARCHAR(255) DEFAULT NULL,
  `details` JSON DEFAULT NULL,
  `status` VARCHAR(30) DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT NULL,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_bd_requests_bd_id` FOREIGN KEY (`bd_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Platform :: canvas_layout
CREATE TABLE IF NOT EXISTS `canvas_layout` (
  `client_id` INT UNSIGNED NOT NULL,
  `layout` JSON DEFAULT NULL,
  PRIMARY KEY (`client_id`),
  CONSTRAINT `fk_canvas_layout_client_id` FOREIGN KEY (`client_id`) REFERENCES `clients` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Spot Registration :: application-compatible schema

CREATE TABLE IF NOT EXISTS `spotreg_stations` (
  `id` INT UNSIGNED AUTO_INCREMENT NOT NULL,
  `game_id` INT UNSIGNED NOT NULL,
  `station_name` VARCHAR(255) NOT NULL,
  `station_code` VARCHAR(40) DEFAULT NULL,
  `station_order` INT DEFAULT 0,
  `icon` VARCHAR(16) DEFAULT NULL,
  `heading_1` VARCHAR(500) DEFAULT NULL,
  `description_text` TEXT DEFAULT NULL,
  `image_url` VARCHAR(500) DEFAULT NULL,
  `is_active` TINYINT(1) DEFAULT 1,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `station_code` (`station_code`),
  KEY `game_id` (`game_id`),
  CONSTRAINT `fk_spotreg_stations_game_id`
    FOREIGN KEY (`game_id`) REFERENCES `games` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `spotreg_station_fields` (
  `id` INT UNSIGNED AUTO_INCREMENT NOT NULL,
  `station_id` INT UNSIGNED NOT NULL,
  `field_label` VARCHAR(255) DEFAULT NULL,
  `field_type` VARCHAR(50) DEFAULT 'text',
  `field_options` JSON DEFAULT NULL,
  `is_required` TINYINT(1) DEFAULT 0,
  `field_order` INT DEFAULT 0,
  PRIMARY KEY (`id`),
  KEY `station_id` (`station_id`),
  CONSTRAINT `fk_spotreg_station_fields_station_id`
    FOREIGN KEY (`station_id`) REFERENCES `spotreg_stations` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `spotreg_progress` (
  `id` INT UNSIGNED AUTO_INCREMENT NOT NULL,
  `session_id` BIGINT UNSIGNED NOT NULL,
  `station_id` INT UNSIGNED NOT NULL,
  `scanned_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `completed_at` TIMESTAMP NULL DEFAULT NULL,
  `answers` JSON DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `session_station` (`session_id`, `station_id`),
  KEY `station_id` (`station_id`),
  CONSTRAINT `fk_spotreg_progress_session_id`
    FOREIGN KEY (`session_id`) REFERENCES `player_sessions` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_spotreg_progress_station_id`
    FOREIGN KEY (`station_id`) REFERENCES `spotreg_stations` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `spotreg_bmi` (
  `id` INT UNSIGNED AUTO_INCREMENT NOT NULL,
  `session_id` BIGINT UNSIGNED DEFAULT NULL,
  `bmi_value` DECIMAL(5,2) DEFAULT NULL,
  `bmi_category` VARCHAR(100) DEFAULT NULL,
  `bmi_percentile` DECIMAL(5,2) DEFAULT NULL,
  `height_cm` DECIMAL(6,2) DEFAULT NULL,
  `weight_kg` DECIMAL(6,2) DEFAULT NULL,
  `age_years` DECIMAL(4,1) DEFAULT NULL,
  `gender` VARCHAR(20) DEFAULT NULL,
  `is_adult` TINYINT(1) DEFAULT 1,
  `source` JSON DEFAULT NULL,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `session_id` (`session_id`),
  CONSTRAINT `fk_spotreg_bmi_session_id`
    FOREIGN KEY (`session_id`) REFERENCES `player_sessions` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;