# DB Schema (115 tables)

## arrowescape_levels (13 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | NO | MUL | NULL |  |
| level_name | varchar(255) | YES |  | Level 1 |  |
| level_order | int | YES |  | 1 |  |
| grid_rows | int | YES |  | 8 |  |
| grid_cols | int | YES |  | 8 |  |
| walls | json | YES |  | NULL |  |
| arrows | json | YES |  | NULL |  |
| exits | json | YES |  | NULL |  |
| obstacles | json | YES |  | NULL |  |
| is_active | tinyint(1) | YES |  | 1 |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## arrowescape_settings (46 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| grid_rows | int | YES |  | 8 |  |
| grid_cols | int | YES |  | 8 |  |
| difficulty | varchar(20) | YES |  | medium |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| bg_color | varchar(20) | YES |  | #0f172a |  |
| primary_color | varchar(20) | YES |  | #f59e0b |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_move_id | int | YES |  | NULL |  |
| sound_win_id | int | YES |  | NULL |  |
| sound_lose_id | int | YES |  | NULL |  |
| intro_text | text | YES |  | NULL |  |
| intro_text_color | varchar(20) | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue → |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| start_button_text_color | varchar(20) | YES |  | NULL |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| submit_button_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| continue_button_text_color | varchar(20) | YES |  | NULL |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| thankyou_subtitle | varchar(500) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## bd_requests (12 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| bd_id | int | NO | MUL | NULL |  |
| business_name | varchar(255) | NO |  | NULL |  |
| gmaps_url | varchar(500) | YES |  | NULL |  |
| social_url | varchar(500) | YES |  | NULL |  |
| game_category | varchar(50) | NO |  | NULL |  |
| status | enum('pending','approved','started_working','game_creating','testing','live','rejected') | YES |  | pending |  |
| client_id | int | YES |  | NULL |  |
| game_id | int | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |
| assigned_to | int | YES |  | NULL |  |

## bejeweled_moves (6 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| session_id | int | YES | MUL | NULL |  |
| move_type | enum('swap','match') | YES |  | NULL |  |
| position_x | int | YES |  | NULL |  |
| position_y | int | YES |  | NULL |  |
| timestamp | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## bejeweled_sessions (8 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| settings_id | int | YES | MUL | NULL |  |
| player_id | varchar(100) | YES | UNI | NULL |  |
| score | int | YES |  | 0 |  |
| moves | int | YES |  | 0 |  |
| start_time | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| end_time | timestamp | YES |  | NULL |  |
| status | enum('active','completed','abandoned') | YES |  | active |  |

## bejeweled_settings (11 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | MUL | NULL |  |
| grid_size | int | YES |  | 8 |  |
| logo_url | varchar(500) | YES |  | NULL |  |
| logo_name | varchar(255) | YES |  | NULL |  |
| theme_colors | json | YES |  | NULL |  |
| match_score | int | YES |  | 10 |  |
| chain_score_multiplier | int | YES |  | 2 |  |
| is_active | tinyint(1) | YES |  | 1 |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## bounce_levels (13 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | NO | MUL | NULL |  |
| level_order | int | YES |  | 0 |  |
| level_name | varchar(100) | YES |  | Level |  |
| width | int | YES |  | 3000 |  |
| height | int | YES |  | 600 |  |
| bg_color | varchar(20) | YES |  | NULL |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| parallax_bg_url | varchar(500) | YES |  | NULL |  |
| time_limit_seconds | int | YES |  | 0 |  |
| target_score | int | YES |  | 0 |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## bounce_objects (19 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| level_id | int | NO | MUL | NULL |  |
| type | enum('platform','moving_platform','spike','spring','coin','goal','wall','death_zone') | YES |  | platform |  |
| x | int | YES |  | 0 |  |
| y | int | YES |  | 0 |  |
| width | int | YES |  | 100 |  |
| height | int | YES |  | 20 |  |
| color | varchar(20) | YES |  | #333 |  |
| image_url | varchar(500) | YES |  | NULL |  |
| move_type | enum('horizontal','vertical','none') | YES |  | none |  |
| move_distance | int | YES |  | 200 |  |
| move_speed | float | YES |  | 1 |  |
| move_start_offset | int | YES |  | 0 |  |
| spring_force | float | YES |  | -18 |  |
| coin_value | int | YES |  | 10 |  |
| goal_text | varchar(50) | YES |  | FINISH |  |
| z_index | int | YES |  | 0 |  |
| object_order | int | YES |  | 0 |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## bounce_progress (12 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| session_id | int | NO | MUL | NULL |  |
| level_id | int | NO | MUL | NULL |  |
| score | int | YES |  | 0 |  |
| coins_collected | int | YES |  | 0 |  |
| time_elapsed | int | YES |  | 0 |  |
| completed | tinyint(1) | YES |  | 0 |  |
| deaths | int | YES |  | 0 |  |
| best_time | int | YES |  | NULL |  |
| best_score | int | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## bounce_settings (25 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | NO | MUL | NULL |  |
| primary_color | varchar(20) | YES |  | #e53935 |  |
| bg_color | varchar(20) | YES |  | #f5f5f5 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| ball_image_url | varchar(500) | YES |  | NULL |  |
| ball_color | varchar(20) | YES |  | #e53935 |  |
| ball_size | int | YES |  | 24 |  |
| gravity | float | YES |  | 0.5 |  |
| jump_force | float | YES |  | -12 |  |
| friction | float | YES |  | 0.85 |  |
| max_speed | float | YES |  | 8 |  |
| intro_text | text | YES |  | NULL |  |
| intro_text_color | varchar(20) | YES |  | #1a1a2e |  |
| outro_text | text | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | #1a1a2e |  |
| time_limit_seconds | int | YES |  | 0 |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| sound_jump_id | int | YES |  | NULL |  |
| sound_coin_id | int | YES |  | NULL |  |
| sound_hit_id | int | YES |  | NULL |  |
| sound_win_id | int | YES |  | NULL |  |
| sound_lose_id | int | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## bowling_settings (46 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| frames | int | YES |  | 10 |  |
| pins | int | YES |  | 10 |  |
| difficulty | varchar(20) | YES |  | medium |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| bg_color | varchar(20) | YES |  | #0f172a |  |
| primary_color | varchar(20) | YES |  | #f59e0b |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_roll_id | int | YES |  | NULL |  |
| sound_strike_id | int | YES |  | NULL |  |
| sound_spare_id | int | YES |  | NULL |  |
| intro_text | text | YES |  | NULL |  |
| intro_text_color | varchar(20) | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue → |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| start_button_text_color | varchar(20) | YES |  | NULL |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| submit_button_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| continue_button_text_color | varchar(20) | YES |  | NULL |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| thankyou_subtitle | varchar(500) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## brand_rewards (9 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| client_id | int | NO | MUL | NULL |  |
| title | varchar(255) | NO |  | NULL |  |
| description | text | YES |  | NULL |  |
| pp_cost | int | NO |  | 0 |  |
| stock | int | YES |  | -1 |  |
| is_active | tinyint(1) | YES |  | 1 |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## breakout_scores (7 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| settings_id | int | NO | MUL | NULL |  |
| player_id | varchar(100) | YES |  | NULL |  |
| score | int | YES |  | 0 |  |
| bricks_destroyed | int | YES |  | 0 |  |
| level | int | YES |  | 1 |  |
| timestamp | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## breakout_settings (50 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| brick_rows | int | YES |  | 5 |  |
| brick_cols | int | YES |  | 8 |  |
| ball_speed | decimal(4,2) | YES |  | 3.00 |  |
| paddle_width | int | YES |  | 120 |  |
| lives | int | YES |  | 3 |  |
| difficulty | varchar(20) | YES |  | medium |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| bg_color | varchar(20) | YES |  | #0f172a |  |
| primary_color | varchar(20) | YES |  | #f43f5e |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_hit_id | int | YES |  | NULL |  |
| sound_brick_id | int | YES |  | NULL |  |
| sound_lose_id | int | YES |  | NULL |  |
| sound_win_id | int | YES |  | NULL |  |
| intro_text | text | YES |  | NULL |  |
| intro_text_color | varchar(20) | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue → |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| start_button_text_color | varchar(20) | YES |  | NULL |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| submit_button_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| continue_button_text_color | varchar(20) | YES |  | NULL |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| thankyou_subtitle | varchar(500) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## brick_images (7 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| image_url | varchar(500) | NO |  | NULL |  |
| name | varchar(255) | YES |  | Brick Image |  |
| is_active | tinyint(1) | YES |  | 1 |  |
| sort_order | int | YES |  | 0 |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## bubbleshooter_scores (5 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| settings_id | int | NO | MUL | NULL |  |
| player_id | varchar(100) | YES |  | NULL |  |
| score | int | YES |  | 0 |  |
| timestamp | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## bubbleshooter_settings (47 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| grid_rows | int | YES |  | 8 |  |
| grid_cols | int | YES |  | 8 |  |
| num_colors | int | YES |  | 5 |  |
| difficulty | varchar(20) | YES |  | medium |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| bg_color | varchar(20) | YES |  | #0f172a |  |
| primary_color | varchar(20) | YES |  | #06b6d4 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_shoot_id | int | YES |  | NULL |  |
| sound_pop_id | int | YES |  | NULL |  |
| sound_gameover_id | int | YES |  | NULL |  |
| intro_text | text | YES |  | NULL |  |
| intro_text_color | varchar(20) | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue → |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| start_button_text_color | varchar(20) | YES |  | NULL |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| submit_button_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| continue_button_text_color | varchar(20) | YES |  | NULL |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| thankyou_subtitle | varchar(500) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## business_developers (9 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| name | varchar(100) | NO |  | NULL |  |
| email | varchar(150) | NO | UNI | NULL |  |
| phone | varchar(50) | YES |  | NULL |  |
| password | varchar(255) | YES |  | NULL |  |
| created_by | int | YES |  | NULL |  |
| is_active | tinyint(1) | YES |  | 1 |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## business_owner_games (7 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| business_owner_id | int | NO | MUL | NULL |  |
| game_id | int | NO | MUL | NULL |  |
| location_name | varchar(255) | YES |  |  |  |
| reward_text | text | YES |  | NULL |  |
| parent_id | int | YES | MUL | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## business_owners (13 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| parent_id | int | YES | MUL | NULL |  |
| business_name | varchar(255) | NO | UNI | NULL |  |
| email | varchar(255) | NO |  | NULL |  |
| password | varchar(255) | NO |  | NULL |  |
| is_active | tinyint(1) | YES |  | 1 |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |
| client_id | int | YES |  | NULL |  |
| phone | varchar(20) | YES |  | NULL |  |
| pincode | varchar(10) | YES |  | NULL |  |
| latitude | decimal(10,7) | YES |  | NULL |  |
| longitude | decimal(10,7) | YES |  | NULL |  |

## business_redemptions (21 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| business_owner_id | int | NO | MUL | NULL |  |
| game_id | int | NO | MUL | NULL |  |
| session_id | int | YES |  | NULL |  |
| code | varchar(6) | YES |  | NULL |  |
| player_name | varchar(255) | YES |  |  |  |
| player_phone | varchar(50) | YES |  |  |  |
| player_email | varchar(255) | YES |  |  |  |
| is_player | tinyint(1) | YES |  | 0 |  |
| status | enum('pending','code_revealed','code_entered','player_confirmed','completed','rejected') | YES |  | pending |  |
| offer_details | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |
| promo_player_id | int | YES |  | NULL |  |
| accepted_by | int | YES |  | NULL |  |
| accepted_at | datetime | YES |  | NULL |  |
| rejected_by | int | YES |  | NULL |  |
| rejected_at | datetime | YES |  | NULL |  |
| reject_reason | varchar(500) | YES |  | NULL |  |
| table_number | varchar(50) | YES |  | NULL |  |
| guest_email_sent | tinyint(1) | YES |  | 0 |  |

## candyblast_sessions (9 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| settings_id | int | YES | MUL | NULL |  |
| player_id | varchar(100) | YES |  | NULL |  |
| score | int | YES |  | 0 |  |
| moves | int | YES |  | 0 |  |
| level_index | int | YES |  | 0 |  |
| start_time | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| end_time | timestamp | YES |  | NULL |  |
| status | enum('active','completed','abandoned') | YES |  | active |  |

## candyblast_settings (13 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | MUL | NULL |  |
| grid_size | int | YES |  | 8 |  |
| logo_url | varchar(500) | YES |  | NULL |  |
| logo_name | varchar(255) | YES |  | NULL |  |
| levels_json | json | YES |  | NULL |  |
| candy_types | int | YES |  | 6 |  |
| match_score | int | YES |  | 10 |  |
| combo_multiplier | int | YES |  | 40 |  |
| special_spawn_rate | decimal(3,2) | YES |  | 0.17 |  |
| is_active | tinyint(1) | YES |  | 1 |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## canvas_layout (3 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| client_id | int | NO | PRI | NULL |  |
| positions | json | YES |  | NULL |  |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## carlaunch_settings (60 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| car_make | varchar(100) | YES |  |  |  |
| car_model | varchar(100) | YES |  |  |  |
| car_year | int | YES |  | 2024 |  |
| car_trim | varchar(100) | YES |  |  |  |
| engine_hp | decimal(7,2) | YES |  | 0.00 |  |
| engine_torque | decimal(7,2) | YES |  | 0.00 |  |
| engine_cylinders | int | YES |  | 0 |  |
| engine_displacement | decimal(5,2) | YES |  | 0.00 |  |
| weight_kg | int | YES |  | 1500 |  |
| drivetrain | varchar(20) | YES |  | RWD |  |
| transmission_type | varchar(20) | YES |  | Automatic |  |
| gears | int | YES |  | 8 |  |
| zero_to_60 | decimal(4,2) | YES |  | 0.00 |  |
| quarter_mile | decimal(5,2) | YES |  | 0.00 |  |
| car_model_url | varchar(500) | YES |  | NULL |  |
| color_options | json | YES |  | NULL |  |
| default_color | varchar(20) | YES |  | #ef4444 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| bg_color | varchar(20) | YES |  | #0f172a |  |
| primary_color | varchar(20) | YES |  | #ef4444 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_start_id | int | YES |  | NULL |  |
| sound_shift_id | int | YES |  | NULL |  |
| sound_finish_id | int | YES |  | NULL |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| intro_text | text | YES |  | NULL |  |
| intro_text_color | varchar(20) | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue → |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| start_button_text_color | varchar(20) | YES |  | NULL |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| submit_button_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| continue_button_text_color | varchar(20) | YES |  | NULL |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| thankyou_subtitle | varchar(500) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## carrom_settings (41 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| intro_text | text | YES |  | NULL |  |
| intro_text_color | varchar(20) | YES |  | #444444 |  |
| outro_text | text | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | #444444 |  |
| thankyou_subtitle | varchar(500) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | #444444 |  |
| bg_color | varchar(20) | YES |  | #0f172a |  |
| primary_color | varchar(20) | YES |  | #6366f1 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| submit_button_text_color | varchar(20) | YES |  | #ffffff |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue Now → |  |
| continue_button_text_color | varchar(20) | YES |  | #ffffff |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| start_button_text_color | varchar(20) | YES |  | #ffffff |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| reveal_text | varchar(500) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## catch_settings (48 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| spawn_rate | int | YES |  | 1000 |  |
| fall_speed | int | YES |  | 2 |  |
| max_misses | int | YES |  | 5 |  |
| time_limit_seconds | int | YES |  | 60 |  |
| item_type | varchar(50) | YES |  | emoji |  |
| basket_color | varchar(20) | YES |  | #8B5CF6 |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| bg_color | varchar(20) | YES |  | #f8f8ff |  |
| primary_color | varchar(20) | YES |  | #8B5CF6 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_catch_id | int | YES |  | NULL |  |
| sound_miss_id | int | YES |  | NULL |  |
| sound_gameover_id | int | YES |  | NULL |  |
| intro_text | text | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue Now → |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |
| intro_text_color | varchar(20) | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | NULL |  |
| thankyou_subtitle | varchar(500) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | NULL |  |
| submit_button_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| continue_button_text_color | varchar(20) | YES |  | NULL |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| start_button_text_color | varchar(20) | YES |  | NULL |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |

## chess_messages (5 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| room_id | int | NO | MUL | NULL |  |
| sender_name | varchar(100) | NO |  | NULL |  |
| message | text | NO |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## chess_moves (10 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| room_id | int | NO | MUL | NULL |  |
| move_number | int | NO |  | NULL |  |
| notation | varchar(20) | NO |  | NULL |  |
| fen_before | varchar(200) | YES |  | NULL |  |
| fen_after | varchar(200) | YES |  | NULL |  |
| player_id | int | YES |  | NULL |  |
| player_color | enum('white','black') | NO |  | NULL |  |
| time_spent | int | YES |  | 0 |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## chess_rooms (24 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| room_code | varchar(6) | NO | UNI | NULL |  |
| game_id | int | NO | MUL | NULL |  |
| player1_id | int | YES |  | NULL |  |
| player2_id | int | YES |  | NULL |  |
| player1_name | varchar(100) | YES |  | Player 1 |  |
| player2_name | varchar(100) | YES |  | Player 2 |  |
| status | enum('waiting','active','finished') | YES | MUL | waiting |  |
| current_turn | enum('white','black') | YES |  | white |  |
| fen | varchar(200) | YES |  | rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1 |  |
| result | enum('ongoing','white','black','draw') | YES |  | ongoing |  |
| time_control | int | YES |  | 0 |  |
| white_time_left | int | YES |  | 0 |  |
| black_time_left | int | YES |  | 0 |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |
| rematch_status | enum('none','requested','accepted','declined','expired') | YES |  | none |  |
| rematch_requested_by | varchar(100) | YES |  | NULL |  |
| rematch_requested_at | timestamp | YES |  | NULL |  |
| rematch_new_room_code | varchar(6) | YES |  | NULL |  |
| rematch_of_id | int | YES |  | NULL |  |
| rematch_requested_by_id | int | YES |  | NULL |  |
| active_clock_color | enum('white','black') | YES |  | white |  |
| clock_started_at | timestamp | YES |  | NULL |  |

## chess_settings (13 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | NO | UNI | NULL |  |
| difficulty | enum('easy','medium','hard','master') | YES |  | medium |  |
| time_control | int | YES |  | 0 |  |
| board_theme | varchar(50) | YES |  | classic |  |
| primary_color | varchar(20) | YES |  | #7B3EFF |  |
| bg_color | varchar(20) | YES |  | #0f0f23 |  |
| intro_text | text | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| show_coordinates | tinyint(1) | YES |  | 1 |  |
| piece_style | varchar(50) | YES |  | classic |  |
| sound_enabled | tinyint(1) | YES |  | 1 |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## classicmaze_settings (21 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| total_levels | int | YES |  | 50 |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| collectible_count | int | YES |  | 3 |  |
| collectible_label | varchar(100) | YES |  | ★ |  |
| bg_color | varchar(20) | YES |  | #0f172a |  |
| primary_color | varchar(20) | YES |  | #6366f1 |  |
| wall_color | varchar(20) | YES |  | #334155 |  |
| path_color | varchar(20) | YES |  | #ffffff |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| intro_text | text | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue → |  |
| is_active | tinyint(1) | YES |  | 1 |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## clients (12 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| company_name | varchar(255) | NO |  | NULL |  |
| contact_name | varchar(255) | YES |  | NULL |  |
| email | varchar(150) | YES |  | NULL |  |
| phone | varchar(50) | YES |  | NULL |  |
| address | text | YES |  | NULL |  |
| notes | text | YES |  | NULL |  |
| slug | varchar(255) | YES | UNI | NULL |  |
| logo_url | varchar(500) | YES |  | NULL |  |
| created_by | int | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## connect4_settings (50 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| board_rows | int | YES |  | 6 |  |
| board_cols | int | YES |  | 7 |  |
| win_count | int | YES |  | 4 |  |
| player_color | varchar(20) | YES |  | #ef4444 |  |
| ai_color | varchar(20) | YES |  | #fbbf24 |  |
| board_color | varchar(20) | YES |  | #3b82f6 |  |
| difficulty | varchar(20) | YES |  | medium |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| bg_color | varchar(20) | YES |  | #0f172a |  |
| primary_color | varchar(20) | YES |  | #3b82f6 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_drop_id | int | YES |  | NULL |  |
| sound_win_id | int | YES |  | NULL |  |
| sound_draw_id | int | YES |  | NULL |  |
| intro_text | text | YES |  | NULL |  |
| intro_text_color | varchar(20) | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue → |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| start_button_text_color | varchar(20) | YES |  | NULL |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| submit_button_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| continue_button_text_color | varchar(20) | YES |  | NULL |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| thankyou_subtitle | varchar(500) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## crossword_settings (38 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| grid_rows | int | YES |  | 10 |  |
| grid_cols | int | YES |  | 10 |  |
| cell_size | int | YES |  | 40 |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| allow_hints | tinyint(1) | YES |  | 1 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| bg_color | varchar(20) | YES |  | #f8f8ff |  |
| primary_color | varchar(20) | YES |  | #7c6ff7 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_correct_id | int | YES |  | NULL |  |
| sound_wrong_id | int | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| blank_cell_image_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| intro_text | text | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| submit_button_text | varchar(255) | YES |  | NULL |  |
| continue_button_text | varchar(255) | YES |  | NULL |  |
| start_button_text | varchar(255) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | varchar(500) | YES |  | NULL |  |
| auto_size | tinyint(1) | YES |  | 0 |  |

## crossword_words (13 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | NO | MUL | NULL |  |
| word_text | varchar(255) | NO |  | NULL |  |
| clue_text | text | YES |  | NULL |  |
| start_row | int | YES |  | 0 |  |
| start_col | int | YES |  | 0 |  |
| direction | enum('across','down') | YES |  | across |  |
| word_order | int | YES |  | 0 |  |
| word_color | varchar(20) | YES |  | #7c6ff7 |  |
| overlay_image_url | varchar(500) | YES |  | NULL |  |
| sound_correct_id | int | YES |  | NULL |  |
| sound_wrong_id | int | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## email_templates (11 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| sender_name | varchar(255) | YES |  | NULL |  |
| sender_email | varchar(255) | YES |  | NULL |  |
| subject | varchar(500) | YES |  | NULL |  |
| header_color | varchar(20) | YES |  | #6366f1 |  |
| header_text | varchar(500) | YES |  | NULL |  |
| body_html | text | YES |  | NULL |  |
| footer_text | text | YES |  | NULL |  |
| is_enabled | tinyint(1) | YES |  | 1 |  |
| use_full_body | tinyint(1) | YES |  | 0 |  |

## flappy_settings (52 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| gravity | decimal(3,2) | YES |  | 0.50 |  |
| flap_strength | decimal(4,2) | YES |  | -8.00 |  |
| pipe_speed | int | YES |  | 3 |  |
| pipe_gap | int | YES |  | 150 |  |
| pipe_width | int | YES |  | 60 |  |
| bird_color | varchar(20) | YES |  | #f59e0b |  |
| pipe_color | varchar(20) | YES |  | #22c55e |  |
| ground_color | varchar(20) | YES |  | #8B4513 |  |
| sky_color | varchar(20) | YES |  | #87CEEB |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| bg_color | varchar(20) | YES |  | #87CEEB |  |
| primary_color | varchar(20) | YES |  | #f59e0b |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_flap_id | int | YES |  | NULL |  |
| sound_score_id | int | YES |  | NULL |  |
| sound_gameover_id | int | YES |  | NULL |  |
| intro_text | text | YES |  | NULL |  |
| intro_text_color | varchar(20) | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue → |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| start_button_text_color | varchar(20) | YES |  | NULL |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| submit_button_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| continue_button_text_color | varchar(20) | YES |  | NULL |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| thankyou_subtitle | varchar(500) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## form_fields (7 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | NO | MUL | NULL |  |
| field_label | varchar(255) | YES |  | NULL |  |
| field_type | varchar(50) | YES |  | text |  |
| field_options | json | YES |  | NULL |  |
| is_required | tinyint(1) | YES |  | 0 |  |
| field_order | int | YES |  | 0 |  |

## game2048_scores (8 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | MUL | NULL |  |
| session_token | varchar(255) | YES |  | NULL |  |
| score | int | YES |  | 0 |  |
| best_score | int | YES |  | 0 |  |
| moves | int | YES |  | 0 |  |
| grid_state | json | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## game2048_settings (51 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| grid_size | int | YES |  | 4 |  |
| target_number | int | YES |  | 2048 |  |
| tile_colors | json | YES |  | NULL |  |
| show_timer | tinyint(1) | YES |  | 0 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #776e65 |  |
| heading_2_color | varchar(20) | YES |  | #776e65 |  |
| heading_3_color | varchar(20) | YES |  | #776e65 |  |
| description_text | text | YES |  | NULL |  |
| description_color | varchar(20) | YES |  | #776e65 |  |
| bg_color | varchar(20) | YES |  | #faf8ef |  |
| primary_color | varchar(20) | YES |  | #8f7a66 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_slide_id | int | YES |  | NULL |  |
| sound_merge_id | int | YES |  | NULL |  |
| sound_win_id | int | YES |  | NULL |  |
| sound_lose_id | int | YES |  | NULL |  |
| intro_text | text | YES |  | NULL |  |
| intro_text_color | varchar(20) | YES |  | #776e65 |  |
| outro_text | text | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | #776e65 |  |
| thankyou_subtitle | text | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | #444444 |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| submit_button_text_color | varchar(20) | YES |  | #ffffff |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue → |  |
| continue_button_text_color | varchar(20) | YES |  | #ffffff |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| start_button_text_color | varchar(20) | YES |  | #ffffff |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |
| overlay_animation_in | varchar(50) | YES |  | flyFromBottom |  |
| keep_going_button_text | varchar(100) | YES |  | Keep Going |  |
| claim_prize_button_text | varchar(100) | YES |  | Claim Prize → |  |
| new_game_button_text | varchar(100) | YES |  | ↻ New Game |  |

## games (31 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| name | varchar(255) | YES |  | NULL |  |
| company_name | varchar(255) | YES |  | NULL |  |
| category | enum('quiz','survey','poll','crossword','spin','memory','jigsaw','wordsearch','pouring','typer','math','maze','screw','tower','2048','snake','nagaraja','catch','reaction','simon','flappy','bounce','space','connect4','bejeweled','tetris','stack','bowling','sudoku','minesweeper','wordscramble','rps','whackamole','hanoi','breakout','bubbleshooter','carlaunch','frustration','stressbuster','soundify','tictactoe','arrowescape','chess','snakeandladder','ludo','Carrom','tictactoemultiplayer','candyblast','blockblaster','classicmaze','stickmaze','spotregistration') | YES |  | quiz |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| client_id | int | YES |  | NULL |  |
| slug | varchar(255) | YES |  | NULL |  |
| description | text | YES |  | NULL |  |
| redirect_url | varchar(500) | YES |  | NULL |  |
| is_active | tinyint(1) | YES |  | 1 |  |
| show_in_play_page | tinyint(1) | YES |  | 0 |  |
| show_in_hero_page | tinyint(1) | YES |  | 0 |  |
| meta_description | varchar(500) | YES |  | NULL |  |
| created_by | int | YES |  | NULL |  |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |
| updated_by | int | YES |  | NULL |  |
| text1 | varchar(500) | YES |  | NULL |  |
| text2 | varchar(500) | YES |  | NULL |  |
| game_type | enum('promogames','branded') | NO |  | promogames |  |
| parent_game_id | int | YES |  | NULL |  |
| location_name | varchar(255) | YES |  | NULL |  |
| business_owner_id | int | YES |  | NULL |  |
| status | enum('development','testing','live') | YES |  | development |  |
| email_settings | json | YES |  | NULL |  |
| template_id | int | YES |  | NULL |  |
| intro_video_url | varchar(500) | YES |  | NULL |  |
| thumbnail_url | varchar(500) | YES |  | NULL |  |
| force_login | tinyint(1) | YES |  | 1 |  |
| testing_started_at | datetime | YES |  | NULL |  |
| high_score | int | YES |  | 0 |  |

## hanoi_scores (7 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| settings_id | int | NO | MUL | NULL |  |
| player_id | varchar(100) | YES |  | NULL |  |
| score | int | YES |  | 0 |  |
| moves | int | YES |  | 0 |  |
| completed | tinyint(1) | YES |  | 0 |  |
| timestamp | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## hanoi_settings (45 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| disks | int | YES |  | 4 |  |
| difficulty | varchar(20) | YES |  | medium |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| bg_color | varchar(20) | YES |  | #0f172a |  |
| primary_color | varchar(20) | YES |  | #6366f1 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_move_id | int | YES |  | NULL |  |
| sound_complete_id | int | YES |  | NULL |  |
| sound_gameover_id | int | YES |  | NULL |  |
| intro_text | text | YES |  | NULL |  |
| intro_text_color | varchar(20) | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue → |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| start_button_text_color | varchar(20) | YES |  | NULL |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| submit_button_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| continue_button_text_color | varchar(20) | YES |  | NULL |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| thankyou_subtitle | varchar(500) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## internal_team (8 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| name | varchar(100) | NO |  | NULL |  |
| email | varchar(150) | NO | UNI | NULL |  |
| role | varchar(50) | YES |  | member |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| phone | varchar(50) | YES |  | NULL |  |
| password | varchar(255) | YES |  | NULL |  |
| permissions | text | YES |  | NULL |  |

## jigsaw_settings (53 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| grid_cols | int | YES |  | 4 |  |
| grid_rows | int | YES |  | 4 |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| bg_color | varchar(20) | YES |  | #f8f8ff |  |
| primary_color | varchar(20) | YES |  | #6366f1 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| puzzle_image_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_correct_id | int | YES |  | NULL |  |
| sound_wrong_id | int | YES |  | NULL |  |
| intro_text | text | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue Now → |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |
| allow_difficulty_selection | tinyint(1) | YES |  | 0 |  |
| start_button_text_color | varchar(20) | YES |  | #ffffff |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| submit_button_text_color | varchar(20) | YES |  | #ffffff |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | #1a1a2e |  |
| continue_button_text_color | varchar(20) | YES |  | #ffffff |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| thankyou_heading_text | varchar(500) | YES |  | NULL |  |
| thankyou_heading_color | varchar(20) | YES |  | #1a1a2e |  |
| thankyou_subtitle_text | varchar(500) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | #444444 |  |
| submit_btn_text | varchar(500) | YES |  | NULL |  |
| submit_btn_text_color | varchar(20) | YES |  | #ffffff |  |
| submit_btn_bg_color | varchar(20) | YES |  | NULL |  |
| continue_now_btn_text | varchar(100) | YES |  | Continue Now → |  |
| continue_now_btn_text_color | varchar(20) | YES |  | #ffffff |  |
| continue_now_btn_bg_color | varchar(20) | YES |  | NULL |  |

## ludo_settings (41 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| intro_text | text | YES |  | NULL |  |
| intro_text_color | varchar(20) | YES |  | #444444 |  |
| outro_text | text | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | #444444 |  |
| thankyou_subtitle | varchar(500) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | #444444 |  |
| bg_color | varchar(20) | YES |  | #0f172a |  |
| primary_color | varchar(20) | YES |  | #6366f1 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| submit_button_text_color | varchar(20) | YES |  | #ffffff |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue Now → |  |
| continue_button_text_color | varchar(20) | YES |  | #ffffff |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| start_button_text_color | varchar(20) | YES |  | #ffffff |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| reveal_text | varchar(500) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## math_progress (9 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | NO | MUL | NULL |  |
| session_token | varchar(255) | NO |  | NULL |  |
| current_level | int | YES |  | 1 |  |
| current_question | int | YES |  | 0 |  |
| total_correct | int | YES |  | 0 |  |
| completed_levels | json | YES |  | NULL |  |
| last_played_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## math_settings (49 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| total_levels | int | YES |  | 100 |  |
| questions_per_level | int | YES |  | 5 |  |
| operations | varchar(100) | YES |  | +,-,× |  |
| number_range_start | int | YES |  | 1 |  |
| number_range_end | int | YES |  | 100 |  |
| allow_negative | tinyint(1) | YES |  | 0 |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_per_question | int | YES |  | 0 |  |
| pass_threshold | int | YES |  | 5 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_text | text | YES |  | NULL |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| intro_text | text | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| bg_color | varchar(20) | YES |  | #f0fdf4 |  |
| primary_color | varchar(20) | YES |  | #22c55e |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_correct_id | int | YES |  | NULL |  |
| sound_wrong_id | int | YES |  | NULL |  |
| overlay_animation_in | varchar(50) | YES |  | flyFromBottom |  |
| overlay_animation_out | varchar(50) | YES |  | flyToTop |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue → |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |
| outro_text_color | varchar(20) | YES |  | #1a1a2e |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| start_button_text_color | varchar(20) | YES |  | NULL |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| continue_button_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| submit_button_text_color | varchar(20) | YES |  | NULL |  |
| thankyou_subtitle | varchar(255) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | NULL |  |

## maze_progress (9 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | NO | MUL | NULL |  |
| session_token | varchar(255) | NO |  | NULL |  |
| current_level | int | YES |  | 1 |  |
| completed_levels | json | YES |  | NULL |  |
| total_collectibles | int | YES |  | 0 |  |
| best_time | int | YES |  | NULL |  |
| last_played_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## maze_settings (38 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| total_levels | int | YES |  | 50 |  |
| grid_size_min | int | YES |  | 5 |  |
| grid_size_max | int | YES |  | 20 |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| collectible_count | int | YES |  | 3 |  |
| collectible_label | varchar(100) | YES |  | ★ |  |
| collectible_images | json | YES |  | NULL |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_text | text | YES |  | NULL |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| intro_text | text | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| bg_color | varchar(20) | YES |  | #0f172a |  |
| primary_color | varchar(20) | YES |  | #6366f1 |  |
| wall_color | varchar(20) | YES |  | #1e293b |  |
| path_color | varchar(20) | YES |  | #ffffff |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_collect_id | int | YES |  | NULL |  |
| sound_complete_id | int | YES |  | NULL |  |
| overlay_animation_in | varchar(50) | YES |  | flyFromBottom |  |
| overlay_animation_out | varchar(50) | YES |  | flyToTop |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue → |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## memory_settings (59 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| card_shape | varchar(50) | YES |  | rounded |  |
| card_radius | int | YES |  | 8 |  |
| grid_cols | int | YES |  | 4 |  |
| grid_rows | int | YES |  | 4 |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| timer_position | varchar(20) | YES |  | top_center |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_text | text | YES |  | NULL |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| intro_text | text | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| bg_color | varchar(20) | YES |  | #f8f8ff |  |
| primary_color | varchar(20) | YES |  | #7c6ff7 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| card_cover_image_url | varchar(500) | YES |  | NULL |  |
| overlay_image_url | varchar(500) | YES |  | NULL |  |
| overlay_animation_in | varchar(50) | YES |  | flyFromBottom |  |
| overlay_animation_out | varchar(50) | YES |  | flyToTop |  |
| overlay_idle_time | int | YES |  | 3 |  |
| overlay_duration | int | YES |  | 3 |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| gif_url | varchar(500) | YES |  | NULL |  |
| thankyou_subtitle | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_flip_id | int | YES |  | NULL |  |
| sound_match_id | int | YES |  | NULL |  |
| sound_nomatch_id | int | YES |  | NULL |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| start_button_text_color | varchar(20) | YES |  | #ffffff |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue Now → |  |
| continue_button_text_color | varchar(20) | YES |  | #ffffff |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| next_button_text | varchar(100) | YES |  | Next |  |
| next_button_text_color | varchar(20) | YES |  | #ffffff |  |
| next_button_bg_color | varchar(20) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |
| outro_text_color | varchar(20) | YES |  | #1a1a2e |  |
| submit_button_text_color | varchar(20) | YES |  | #ffffff |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| redirect_url | varchar(500) | YES |  | NULL |  |
| redirect_delay | int | YES |  | 3 |  |
| redirect_open_new_tab | tinyint(1) | YES |  | 0 |  |

## memory_tiles (8 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | NO | MUL | NULL |  |
| image_url | varchar(500) | NO |  | NULL |  |
| tile_label | varchar(255) | YES |  | NULL |  |
| pair_id | int | YES |  | NULL |  |
| tile_order | int | YES |  | 0 |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## minesweeper_settings (47 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| grid_rows | int | YES |  | 9 |  |
| grid_cols | int | YES |  | 9 |  |
| mines | int | YES |  | 10 |  |
| difficulty | varchar(20) | YES |  | medium |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| bg_color | varchar(20) | YES |  | #0f172a |  |
| primary_color | varchar(20) | YES |  | #22c55e |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_click_id | int | YES |  | NULL |  |
| sound_explode_id | int | YES |  | NULL |  |
| sound_win_id | int | YES |  | NULL |  |
| intro_text | text | YES |  | NULL |  |
| intro_text_color | varchar(20) | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue → |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| start_button_text_color | varchar(20) | YES |  | NULL |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| submit_button_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| continue_button_text_color | varchar(20) | YES |  | NULL |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| thankyou_subtitle | varchar(500) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## nagaraja_settings (42 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| world_width | int | YES |  | 1600 |  |
| world_height | int | YES |  | 1200 |  |
| speed | int | YES |  | 5 |  |
| snake_color | varchar(20) | YES |  | #22c55e |  |
| ai_snake_count | int | YES |  | 6 |  |
| ai_speed | int | YES |  | 3 |  |
| gift_count | int | YES |  | 40 |  |
| gifts_json | mediumtext | YES |  | NULL |  |
| boost_enabled | tinyint(1) | YES |  | 1 |  |
| show_timer | tinyint(1) | YES |  | 0 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| bg_color | varchar(20) | YES |  | #0d0a1a |  |
| primary_color | varchar(20) | YES |  | #8b5cf6 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_eat_id | int | YES |  | NULL |  |
| sound_gameover_id | int | YES |  | NULL |  |
| intro_text | text | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue Now → |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| reveal_text | varchar(500) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## notifications (9 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| user_id | int | NO | MUL | NULL |  |
| user_type | enum('admin','it','bd','business_owner') | NO |  | NULL |  |
| type | varchar(20) | YES |  | info |  |
| title | varchar(255) | NO |  | NULL |  |
| message | text | YES |  | NULL |  |
| link | varchar(500) | YES |  | NULL |  |
| read_at | timestamp | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## options (16 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| question_id | int | NO | MUL | NULL |  |
| option_text | varchar(500) | YES |  | NULL |  |
| option_image_url | varchar(500) | YES |  | NULL |  |
| is_correct | tinyint(1) | YES |  | 0 |  |
| option_order | int | YES |  | 0 |  |
| option_overlay_image_url | varchar(500) | YES |  | NULL |  |
| option_text_color | varchar(20) | YES |  | #ffffff |  |
| option_color | varchar(20) | YES |  | #1a1a2e |  |
| option_border_color | varchar(20) | YES |  | transparent |  |
| option_border_width | int | YES |  | 0 |  |
| option_border_radius | int | YES |  | 12 |  |
| option_font_gradient | varchar(500) | YES |  | NULL |  |
| option_bg_gradient | varchar(500) | YES |  | NULL |  |
| option_border_gradient | varchar(500) | YES |  | NULL |  |
| option_corners_json | varchar(500) | YES |  | NULL |  |

## otp_tokens (6 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| email | varchar(255) | NO |  | NULL |  |
| otp_code | varchar(10) | NO |  | NULL |  |
| used | tinyint(1) | YES |  | 0 |  |
| expires_at | datetime | NO |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## pc_transactions (10 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| player_id | int | NO | MUL | NULL |  |
| type | enum('earn','spend','reset','referral_bonus') | NO |  | NULL |  |
| points | int | NO |  | NULL |  |
| game_id | int | YES |  | NULL |  |
| note | varchar(255) | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| session_id | int | YES | MUL | NULL |  |
| game_type | varchar(50) | YES |  | NULL |  |
| level | int | NO |  | 0 |  |

## player_answers (10 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| session_id | int | NO | MUL | NULL |  |
| question_id | int | YES |  | NULL |  |
| crossword_word_id | int | YES |  | NULL |  |
| option_id | int | YES |  | NULL |  |
| answer_text | varchar(500) | YES |  | NULL |  |
| is_correct | tinyint(1) | YES |  | 0 |  |
| question_type | varchar(50) | YES |  | NULL |  |
| answered_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| option_ids | json | YES |  | NULL |  |

## player_best_scores (6 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| promo_player_id | int | NO | MUL | NULL |  |
| game_id | int | NO | MUL | NULL |  |
| best_score | int | YES |  | 0 |  |
| plays | int | YES |  | 1 |  |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## player_sessions (23 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | NO | MUL | NULL |  |
| session_token | varchar(255) | YES | UNI | NULL |  |
| player_data | json | YES |  | NULL |  |
| score | int | YES |  | 0 |  |
| total_scoreable | int | YES |  | 0 |  |
| completed | tinyint(1) | YES |  | 0 |  |
| email_sent | tinyint(1) | YES |  | 0 |  |
| source_type | varchar(20) | YES |  | direct |  |
| completed_at | timestamp | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| pc_awarded | tinyint(1) | YES |  | 0 |  |
| promo_player_id | int | YES |  | NULL |  |
| utm_source | varchar(255) | YES |  | NULL |  |
| utm_medium | varchar(255) | YES |  | NULL |  |
| utm_campaign | varchar(255) | YES |  | NULL |  |
| utm_term | varchar(255) | YES |  | NULL |  |
| utm_content | varchar(255) | YES |  | NULL |  |
| selected_question_ids | json | YES |  | NULL |  |
| referred_by | int | YES |  | NULL |  |
| device_id | varchar(255) | YES |  | NULL |  |
| email_error | varchar(500) | YES |  | NULL |  |
| reward_voucher | varchar(500) | YES |  | NULL |  |

## pouring_settings (41 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| target_ml | int | YES |  | 50 |  |
| tolerance_ml | int | YES |  | 5 |  |
| max_ml | int | YES |  | 200 |  |
| pour_speed | decimal(3,2) | YES |  | 1.00 |  |
| viscosity | decimal(3,2) | YES |  | 1.00 |  |
| water_color | varchar(20) | YES |  | #4da6ff |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| allow_retries | tinyint(1) | YES |  | 1 |  |
| max_retries | int | YES |  | 3 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| bg_color | varchar(20) | YES |  | #f0f4ff |  |
| primary_color | varchar(20) | YES |  | #6366f1 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_correct_id | int | YES |  | NULL |  |
| sound_wrong_id | int | YES |  | NULL |  |
| sound_pour_id | int | YES |  | NULL |  |
| intro_text | text | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue Now → |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## pp_transactions (7 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| player_id | int | NO |  | NULL |  |
| type | enum('earn','spend') | NO |  | NULL |  |
| points | int | NO |  | NULL |  |
| game_id | int | YES |  | NULL |  |
| note | varchar(255) | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## promo_coin_rewards (10 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| player_id | int | NO | MUL | NULL |  |
| game_id | int | YES |  | NULL |  |
| session_ref | varchar(255) | NO |  | NULL |  |
| reward_type | varchar(50) | YES |  | GAME_COMPLETED |  |
| points | int | NO |  | 0 |  |
| result | varchar(50) | YES |  | NULL |  |
| score | int | YES |  | NULL |  |
| source | varchar(30) | YES |  | claim |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## promo_players (14 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| name | varchar(255) | NO |  | NULL |  |
| age | int | YES |  | NULL |  |
| dob | date | YES |  | NULL |  |
| email | varchar(255) | NO | UNI | NULL |  |
| whatsapp | varchar(20) | YES |  | NULL |  |
| city | varchar(100) | YES |  | NULL |  |
| pincode | varchar(10) | YES |  | NULL |  |
| pc_balance | int | NO |  | 100 |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| username | varchar(50) | YES | UNI | NULL |  |
| username_changed_at | datetime | YES |  | NULL |  |
| avatar_id | varchar(50) | YES |  | av-3 |  |
| profile_complete | tinyint(1) | YES |  | 0 |  |

## questions (24 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | NO | MUL | NULL |  |
| question_text | text | NO |  | NULL |  |
| question_image_url | varchar(500) | YES |  | NULL |  |
| question_type | varchar(50) | YES |  | right_wrong |  |
| question_color | varchar(20) | YES |  | #1a1a2e |  |
| question_order | int | YES |  | 0 |  |
| num_options | int | YES |  | 4 |  |
| question_bg_image_url | varchar(500) | YES |  | NULL |  |
| sound_correct | varchar(500) | YES |  | NULL |  |
| sound_wrong | varchar(500) | YES |  | NULL |  |
| sound_neutral | varchar(500) | YES |  | NULL |  |
| sound_correct_id | int | YES |  | NULL |  |
| sound_wrong_id | int | YES |  | NULL |  |
| sound_neutral_id | int | YES |  | NULL |  |
| overlay_duration | int | YES |  | 3 |  |
| overlay_idle_time | int | YES |  | 3 |  |
| overlay_animation_in | varchar(50) | YES |  | flyFromBottom |  |
| overlay_animation_out | varchar(50) | YES |  | flyToTop |  |
| question_image_animation | varchar(50) | YES |  | float |  |
| answer_text | varchar(500) | YES |  | NULL |  |
| answer_is_number | tinyint(1) | YES |  | 0 |  |
| expected_answer | varchar(500) | YES |  | NULL |  |
| comparison_type | varchar(20) | YES |  | exact |  |

## quiz_generated_codes (7 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | NO | MUL | NULL |  |
| submission_id | int | YES |  | NULL |  |
| user_id | int | YES |  | NULL |  |
| generated_code | varchar(100) | NO |  | NULL |  |
| seq_number | int | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## quiz_settings (84 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| primary_color | varchar(20) | YES |  | NULL |  |
| bg_color | varchar(20) | YES |  | NULL |  |
| intro_text | text | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| show_progress | tinyint(1) | YES |  | 1 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| send_email | tinyint(1) | YES |  | 1 |  |
| win_sound_url | varchar(500) | YES |  | NULL |  |
| win_sound_id | int | YES |  | NULL |  |
| lose_sound_id | int | YES |  | NULL |  |
| sound_correct_id | int | YES |  | NULL |  |
| sound_wrong_id | int | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| allow_back | tinyint(1) | YES |  | 0 |  |
| time_per_question | int | YES |  | 0 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #1a1a2e |  |
| intro_text_color | varchar(20) | YES |  | #444444 |  |
| thankyou_subtitle | varchar(500) | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | #1a1a2e |  |
| thankyou_subtitle_color | varchar(20) | YES |  | #444444 |  |
| start_button_text_color | varchar(20) | YES |  | #ffffff |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| submit_button_text_color | varchar(20) | YES |  | #ffffff |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| continue_button_text_color | varchar(20) | YES |  | #ffffff |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| next_button_text | varchar(100) | YES |  | Next → |  |
| next_button_text_color | varchar(20) | YES |  | #ffffff |  |
| next_button_bg_color | varchar(20) | YES |  | NULL |  |
| randomize_questions | tinyint(1) | YES |  | 0 |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| continue_button_text | varchar(500) | YES |  | NULL |  |
| questions_per_session | int | YES |  | 0 |  |
| sound_neutral_id | int | YES |  | NULL |  |
| enable_mascot | tinyint(1) | YES |  | 0 |  |
| enable_speech | tinyint(1) | YES |  | 0 |  |
| speech_language | varchar(20) | YES |  | en |  |
| speech_rate | float | YES |  | 1 |  |
| speech_pitch | float | YES |  | 1 |  |
| anim_config_json | json | YES |  | NULL |  |
| submit_modal_heading | varchar(200) | YES |  | NULL |  |
| submit_modal_message | varchar(500) | YES |  | NULL |  |
| bg_music_url | varchar(500) | YES |  | NULL |  |
| bg_music_volume | float | YES |  | 0.5 |  |
| default_option_color | varchar(20) | YES |  | #1a1a2e |  |
| default_option_text_color | varchar(20) | YES |  | #ffffff |  |
| default_option_border_color | varchar(20) | YES |  | transparent |  |
| default_option_border_width | int | YES |  | 0 |  |
| default_option_border_radius | int | YES |  | 12 |  |
| default_option_font_gradient | varchar(500) | YES |  | NULL |  |
| default_option_bg_json | varchar(2000) | YES |  | NULL |  |
| default_option_font_json | varchar(2000) | YES |  | NULL |  |
| default_option_bg_gradient | varchar(500) | YES |  | NULL |  |
| default_option_border_json | varchar(2000) | YES |  | NULL |  |
| default_option_corners_json | varchar(500) | YES |  | NULL |  |
| voucher_offers_enabled | tinyint(1) | YES |  | 0 |  |
| voucher_offers | text | YES |  | NULL |  |
| voucher_message | varchar(500) | YES |  | NULL |  |
| voucher_show_on_thank_you | tinyint(1) | YES |  | 1 |  |
| code_generation_enabled | tinyint(1) | YES |  | 0 |  |
| code_from | varchar(50) | YES |  | NULL |  |
| code_to | varchar(50) | YES |  | NULL |  |
| code_show_on_thank_you | tinyint(1) | YES |  | 1 |  |
| code_send_in_email | tinyint(1) | YES |  | 0 |  |
| code_label | varchar(100) | YES |  | NULL |  |
| code_current_number | int | YES |  | 0 |  |
| code_shuffle_k | int | YES |  | NULL |  |
| code_shuffle_salt | int | YES |  | NULL |  |
| voucher_html | text | YES |  | NULL |  |
| voucher_items | text | YES |  | NULL |  |
| one_email_only | tinyint(1) | YES |  | 0 |  |
| terms_content | text | YES |  | NULL |  |

## reaction_settings (46 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| rounds | int | YES |  | 5 |  |
| color_change_delay | int | YES |  | 2000 |  |
| target_color | varchar(20) | YES |  | #22c55e |  |
| show_leaderboard | tinyint(1) | YES |  | 1 |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| bg_color | varchar(20) | YES |  | #0f172a |  |
| primary_color | varchar(20) | YES |  | #ef4444 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_correct_id | int | YES |  | NULL |  |
| sound_wrong_id | int | YES |  | NULL |  |
| intro_text | text | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue Now → |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |
| intro_text_color | varchar(20) | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | NULL |  |
| thankyou_subtitle | varchar(500) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | NULL |  |
| submit_button_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| continue_button_text_color | varchar(20) | YES |  | NULL |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| start_button_text_color | varchar(20) | YES |  | NULL |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| time_limit_seconds | int | YES |  | 0 |  |

## redemptions (6 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| player_id | int | NO | MUL | NULL |  |
| reward_id | int | NO | MUL | NULL |  |
| pp_spent | int | NO |  | NULL |  |
| status | enum('pending','confirmed','cancelled') | YES |  | pending |  |
| redeemed_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## reset_log (3 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | 1 |  |
| last_reset_at | timestamp | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## rps_settings (45 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| rounds | int | YES |  | 5 |  |
| difficulty | varchar(20) | YES |  | medium |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| bg_color | varchar(20) | YES |  | #0f172a |  |
| primary_color | varchar(20) | YES |  | #ef4444 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_win_id | int | YES |  | NULL |  |
| sound_lose_id | int | YES |  | NULL |  |
| sound_draw_id | int | YES |  | NULL |  |
| intro_text | text | YES |  | NULL |  |
| intro_text_color | varchar(20) | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue → |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| start_button_text_color | varchar(20) | YES |  | NULL |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| submit_button_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| continue_button_text_color | varchar(20) | YES |  | NULL |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| thankyou_subtitle | varchar(500) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## screw_settings (51 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| board_rows | int | YES |  | 6 |  |
| board_cols | int | YES |  | 6 |  |
| block_colors | varchar(500) | YES |  | #c0392b,#2980b9,#27ae60,#f39c12,#8e44ad |  |
| screws_per_block | int | YES |  | 2 |  |
| empty_holes | int | YES |  | 3 |  |
| difficulty | varchar(20) | YES |  | medium |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_limit_seconds | int | YES |  | 120 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| bg_color | varchar(20) | YES |  | #f0e6d3 |  |
| primary_color | varchar(20) | YES |  | #8B4513 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| reveal_image_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_screw_id | int | YES |  | NULL |  |
| sound_fall_id | int | YES |  | NULL |  |
| sound_reveal_id | int | YES |  | NULL |  |
| intro_text | text | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue Now → |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| reveal_text | varchar(500) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |
| start_button_text_color | varchar(20) | YES |  | NULL |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| submit_button_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| continue_button_text_color | varchar(20) | YES |  | NULL |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| thankyou_subtitle | varchar(500) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | NULL |  |
| intro_text_color | varchar(20) | YES |  | NULL |  |

## simon_settings (52 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| num_rounds | int | YES |  | 8 |  |
| num_colors | int | YES |  | 4 |  |
| speed | varchar(20) | YES |  | medium |  |
| color_1 | varchar(20) | YES |  | #ef4444 |  |
| color_2 | varchar(20) | YES |  | #3b82f6 |  |
| color_3 | varchar(20) | YES |  | #22c55e |  |
| color_4 | varchar(20) | YES |  | #f59e0b |  |
| color_5 | varchar(20) | YES |  | #8b5cf6 |  |
| color_6 | varchar(20) | YES |  | #ec4899 |  |
| show_timer | tinyint(1) | YES |  | 0 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| bg_color | varchar(20) | YES |  | #1a1a2e |  |
| primary_color | varchar(20) | YES |  | #6366f1 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_correct_id | int | YES |  | NULL |  |
| sound_wrong_id | int | YES |  | NULL |  |
| sound_gameover_id | int | YES |  | NULL |  |
| intro_text | text | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue Now → |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |
| intro_text_color | varchar(20) | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | NULL |  |
| thankyou_subtitle | varchar(500) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | NULL |  |
| submit_button_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| continue_button_text_color | varchar(20) | YES |  | NULL |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| start_button_text_color | varchar(20) | YES |  | NULL |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |

## snake_ladder_settings (41 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| intro_text | text | YES |  | NULL |  |
| intro_text_color | varchar(20) | YES |  | #444444 |  |
| outro_text | text | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | #444444 |  |
| thankyou_subtitle | varchar(500) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | #444444 |  |
| bg_color | varchar(20) | YES |  | #0f172a |  |
| primary_color | varchar(20) | YES |  | #6366f1 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| submit_button_text_color | varchar(20) | YES |  | #ffffff |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue Now → |  |
| continue_button_text_color | varchar(20) | YES |  | #ffffff |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| start_button_text_color | varchar(20) | YES |  | #ffffff |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| reveal_text | varchar(500) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## snake_settings (50 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| board_width | int | YES |  | 20 |  |
| board_height | int | YES |  | 20 |  |
| speed | int | YES |  | 5 |  |
| snake_color | varchar(20) | YES |  | #22c55e |  |
| food_color | varchar(20) | YES |  | #ef4444 |  |
| wall_mode | varchar(20) | YES |  | wall |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| bg_color | varchar(20) | YES |  | #0f172a |  |
| primary_color | varchar(20) | YES |  | #22c55e |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_eat_id | int | YES |  | NULL |  |
| sound_gameover_id | int | YES |  | NULL |  |
| intro_text | text | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue Now → |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| reveal_text | varchar(500) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |
| intro_text_color | varchar(20) | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | NULL |  |
| thankyou_subtitle | varchar(500) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | NULL |  |
| submit_button_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| continue_button_text_color | varchar(20) | YES |  | NULL |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| start_button_text_color | varchar(20) | YES |  | NULL |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| reveal_image_url | varchar(500) | YES |  | NULL |  |

## soundify_settings (51 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_3_color | varchar(20) | YES |  | #444444 |  |
| description_color | varchar(20) | YES |  | #666666 |  |
| custom_win_msg | varchar(500) | YES |  | NULL |  |
| custom_lose_msg | varchar(500) | YES |  | NULL |  |
| try_again_btn_text | varchar(100) | YES |  | NULL |  |
| try_again_text_color | varchar(20) | YES |  | #ffffff |  |
| try_again_bg_color | varchar(20) | YES |  | NULL |  |
| continue_btn_text | varchar(100) | YES |  | NULL |  |
| continue_btn_text_color | varchar(20) | YES |  | #ffffff |  |
| continue_btn_bg_color | varchar(20) | YES |  | NULL |  |
| bg_color | varchar(20) | YES |  | #1a1a2e |  |
| primary_color | varchar(20) | YES |  | #8b5cf6 |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| meta_description | text | YES |  | NULL |  |
| sound_correct_id | int | YES |  | NULL |  |
| sound_wrong_id | int | YES |  | NULL |  |
| win_sound_id | int | YES |  | NULL |  |
| lose_sound_id | int | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | varchar(255) | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| start_button_text | varchar(100) | YES |  | NULL |  |
| start_button_text_color | varchar(20) | YES |  | #ffffff |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| thankyou_heading_text | varchar(500) | YES |  | NULL |  |
| thankyou_heading_color | varchar(20) | YES |  | NULL |  |
| thankyou_subtitle_text | varchar(500) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | NULL |  |
| submit_btn_text | varchar(100) | YES |  | NULL |  |
| submit_btn_text_color | varchar(20) | YES |  | #ffffff |  |
| submit_btn_bg_color | varchar(20) | YES |  | NULL |  |
| redirect_url | varchar(500) | YES |  | NULL |  |
| continue_now_btn_text | varchar(100) | YES |  | NULL |  |
| continue_now_btn_text_color | varchar(20) | YES |  | #ffffff |  |
| continue_now_btn_bg_color | varchar(20) | YES |  | NULL |  |
| time_per_question | int | YES |  | 30 |  |
| max_sound_replays | int | YES |  | 1 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## soundify_songs (11 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | NO |  | NULL |  |
| song_title | varchar(500) | YES |  | NULL |  |
| song_url | varchar(500) | YES |  | NULL |  |
| option_1 | varchar(500) | YES |  | NULL |  |
| option_2 | varchar(500) | YES |  | NULL |  |
| option_3 | varchar(500) | YES |  | NULL |  |
| option_4 | varchar(500) | YES |  | NULL |  |
| correct_option | int | YES |  | 1 |  |
| song_order | int | YES |  | 0 |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## sounds (7 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | NO | MUL | NULL |  |
| name | varchar(255) | NO |  | NULL |  |
| sound_type | varchar(50) | YES |  | NULL |  |
| file_url | varchar(500) | NO |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| url | varchar(500) | YES |  | NULL |  |

## space_enemies (14 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | NO | MUL | NULL |  |
| enemy_name | varchar(100) | NO |  | NULL |  |
| image_url | varchar(500) | YES |  | NULL |  |
| width | int | YES |  | 30 |  |
| height | int | YES |  | 30 |  |
| color | varchar(20) | YES |  | #ef4444 |  |
| speed | int | YES |  | 2 |  |
| hp | int | YES |  | 1 |  |
| points_value | int | YES |  | 10 |  |
| attack_damage | int | YES |  | 1 |  |
| move_pattern | enum('straight','zigzag','circle','sine','random') | YES |  | straight |  |
| shoot_pattern | enum('none','single','double','spread') | YES |  | none |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## space_levels (13 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | NO | MUL | NULL |  |
| level_order | int | YES |  | 0 |  |
| level_name | varchar(100) | YES |  | Level |  |
| width | int | YES |  | 800 |  |
| height | int | YES |  | 600 |  |
| bg_color | varchar(20) | YES |  | NULL |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| time_limit_seconds | int | YES |  | 0 |  |
| target_score | int | YES |  | 0 |  |
| enemy_spawn_rate | int | YES |  | 1000 |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## space_progress (12 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| session_id | int | NO | MUL | NULL |  |
| level_id | int | NO | MUL | NULL |  |
| score | int | YES |  | 0 |  |
| kills | int | YES |  | 0 |  |
| time_elapsed | int | YES |  | 0 |  |
| completed | tinyint(1) | YES |  | 0 |  |
| deaths | int | YES |  | 0 |  |
| best_time | int | YES |  | NULL |  |
| best_score | int | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## space_settings (23 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | NO | MUL | NULL |  |
| primary_color | varchar(20) | YES |  | #3b82f6 |  |
| secondary_color | varchar(20) | YES |  | #1e40af |  |
| accent_color | varchar(20) | YES |  | #fbbf24 |  |
| bg_color | varchar(20) | YES |  | #0f172a |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| star_density | int | YES |  | 50 |  |
| enemy_speed | int | YES |  | 2 |  |
| player_speed | int | YES |  | 4 |  |
| laser_speed | int | YES |  | 6 |  |
| intro_text | text | YES |  | NULL |  |
| intro_text_color | varchar(20) | YES |  | #e2e8f0 |  |
| outro_text | text | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | #e2e8f0 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| sound_laser_id | int | YES |  | NULL |  |
| sound_explosion_id | int | YES |  | NULL |  |
| sound_hit_id | int | YES |  | NULL |  |
| sound_powerup_id | int | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## space_ships (14 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | NO | MUL | NULL |  |
| ship_name | varchar(100) | NO |  | NULL |  |
| image_url | varchar(500) | YES |  | NULL |  |
| width | int | YES |  | 40 |  |
| height | int | YES |  | 40 |  |
| color | varchar(20) | YES |  | #3b82f6 |  |
| speed | int | YES |  | 4 |  |
| laser_speed | int | YES |  | 6 |  |
| laser_width | int | YES |  | 4 |  |
| laser_damage | int | YES |  | 1 |  |
| shield_points | int | YES |  | 100 |  |
| is_default | tinyint(1) | YES |  | 0 |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## space_weapons (11 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | NO | MUL | NULL |  |
| weapon_name | varchar(100) | NO |  | NULL |  |
| image_url | varchar(500) | YES |  | NULL |  |
| laser_speed | int | YES |  | 6 |  |
| laser_width | int | YES |  | 4 |  |
| laser_damage | int | YES |  | 1 |  |
| fire_rate | int | YES |  | 200 |  |
| cost | int | YES |  | 0 |  |
| description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## spin_segments (15 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | NO | MUL | NULL |  |
| label | varchar(100) | NO |  | NULL |  |
| bg_color | varchar(20) | YES |  | #7C6FF7 |  |
| text_color | varchar(20) | YES |  | #FFFFFF |  |
| weight | int | NO |  | 100 |  |
| segment_type | enum('prize','no_prize','try_again') | NO |  | prize |  |
| prize_description | text | YES |  | NULL |  |
| lose_message | varchar(255) | YES |  | NULL |  |
| win_message | varchar(255) | YES |  | NULL |  |
| coupon_code | varchar(100) | YES |  | NULL |  |
| coupon_image_url | varchar(500) | YES |  | NULL |  |
| overlay_image_url | varchar(500) | YES |  | NULL |  |
| sound_id | int | YES |  | NULL |  |
| segment_order | int | NO |  | 0 |  |

## spin_settings (46 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | NO | UNI | NULL |  |
| heading_1 | varchar(255) | YES |  | NULL |  |
| heading_2 | varchar(255) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| spin_mode | enum('once','unlimited') | NO |  | once |  |
| win_message | text | YES |  | NULL |  |
| lose_message | text | YES |  | NULL |  |
| wheel_bg_color | varchar(20) | YES |  | #FFFFFF |  |
| pointer_color | varchar(20) | YES |  | #EF4444 |  |
| center_color | varchar(20) | YES |  | #1F2937 |  |
| center_label | varchar(50) | YES |  | SPIN |  |
| center_image_url | varchar(500) | YES |  | NULL |  |
| bg_color | varchar(20) | YES |  | #F8F8FF |  |
| primary_color | varchar(20) | YES |  | #7C6FF7 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_spin_id | int | YES |  | NULL |  |
| sound_win_id | int | YES |  | NULL |  |
| sound_lose_id | int | YES |  | NULL |  |
| meta_description | varchar(500) | YES |  | NULL |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| start_button_text_color | varchar(20) | YES |  | #ffffff |  |
| start_button_text | varchar(255) | YES |  | NULL |  |
| terms_text | varchar(255) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| continue_button_text_color | varchar(20) | YES |  | #ffffff |  |
| continue_button_text | varchar(255) | YES |  | NULL |  |
| redirect_url | varchar(500) | YES |  | NULL |  |
| redirect_open_new_tab | tinyint(1) | YES |  | 0 |  |
| redirect_delay | varchar(10) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| submit_button_text_color | varchar(20) | YES |  | #ffffff |  |
| submit_button_text | varchar(255) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | #444444 |  |
| thankyou_subtitle | text | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | #1a1a2e |  |
| outro_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #1a1a2e |  |
| description_color | varchar(20) | YES |  | #666666 |  |

## spotreg_bmi (12 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| session_id | int | YES | UNI | NULL |  |
| bmi_value | decimal(5,2) | YES |  | NULL |  |
| bmi_category | varchar(100) | YES |  | NULL |  |
| bmi_percentile | decimal(5,2) | YES |  | NULL |  |
| height_cm | decimal(6,2) | YES |  | NULL |  |
| weight_kg | decimal(6,2) | YES |  | NULL |  |
| age_years | decimal(4,1) | YES |  | NULL |  |
| gender | varchar(20) | YES |  | NULL |  |
| is_adult | tinyint(1) | YES |  | 1 |  |
| source | json | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## spotreg_email_settings (19 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| is_enabled | tinyint(1) | YES |  | 0 |  |
| subject | varchar(500) | YES |  | Your Health Checkup Report |  |
| sender_name | varchar(200) | YES |  | Health Camp |  |
| sender_email | varchar(200) | YES |  | NULL |  |
| header_text | varchar(500) | YES |  | ? Your Health Report |  |
| header_color | varchar(20) | YES |  | #4F46E5 |  |
| body_html | mediumtext | YES |  | NULL |  |
| footer_text | text | YES |  | NULL |  |
| accent_color | varchar(20) | YES |  | #4F46E5 |  |
| show_bmi_block | tinyint(1) | YES |  | 1 |  |
| show_entries_table | tinyint(1) | YES |  | 1 |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |
| sender_account | varchar(100) | YES |  | NULL |  |
| show_disclaimer | tinyint(1) | YES |  | 1 |  |
| disclaimer_text | text | YES |  | NULL |  |
| use_full_html | tinyint(1) | YES |  | 0 |  |

## spotreg_progress (6 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| session_id | int | NO | MUL | NULL |  |
| station_id | int | NO | MUL | NULL |  |
| scanned_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| completed_at | timestamp | YES |  | NULL |  |
| answers | json | YES |  | NULL |  |

## spotreg_settings (68 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| bg_color | varchar(20) | YES |  | #f4f6ff |  |
| primary_color | varchar(20) | YES |  | #4F46E5 |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| station_bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| intro_text | text | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| intro_text_color | varchar(20) | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | NULL |  |
| start_button_text | varchar(500) | YES |  | Start Registration |  |
| scan_button_text | varchar(500) | YES |  | Scan Station QR Code |  |
| submit_button_text | varchar(500) | YES |  | Save & Continue |  |
| skip_button_text | varchar(500) | YES |  | Skip for now |  |
| complete_heading | varchar(500) | YES |  | All Stations Complete! |  |
| complete_text | text | YES |  | NULL |  |
| scan_hint_text | varchar(500) | YES |  | Point your camera at the QR code on this station. |  |
| require_order | tinyint(1) | YES |  | 1 |  |
| show_progress | tinyint(1) | YES |  | 1 |  |
| allow_rescan | tinyint(1) | YES |  | 1 |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |
| label_color | varchar(20) | YES |  | #6b7280 |  |
| field_border_color | varchar(20) | YES |  | #e5e7eb |  |
| card_bg_color | varchar(20) | YES |  | #ffffff |  |
| card_radius | varchar(10) | YES |  | 20 |  |
| stations_heading | varchar(500) | YES |  | Find your next station |  |
| stations_subheading | text | YES |  | NULL |  |
| station_done_color | varchar(20) | YES |  | #15803d |  |
| start_button_text_color | varchar(20) | YES |  | #ffffff |  |
| start_button_bg_color | varchar(20) | YES |  | #4F46E5 |  |
| scan_button_text_color | varchar(20) | YES |  | #ffffff |  |
| scan_button_bg_color | varchar(20) | YES |  | #4F46E5 |  |
| submit_button_text_color | varchar(20) | YES |  | #ffffff |  |
| submit_button_bg_color | varchar(20) | YES |  | #4F46E5 |  |
| skip_button_text_color | varchar(20) | YES |  | #6b7280 |  |
| skip_button_bg_color | varchar(20) | YES |  | transparent |  |
| thankyou_heading | varchar(500) | YES |  | All Stations Complete! |  |
| thankyou_text | text | YES |  | NULL |  |
| thankyou_heading_color | varchar(20) | YES |  | #1a1a2e |  |
| thankyou_text_color | varchar(20) | YES |  | #4b5563 |  |
| thankyou_summary_heading | varchar(500) | YES |  | Your entries |  |
| show_entries_summary | tinyint(1) | YES |  | 1 |  |
| heading_1_size | varchar(10) | YES |  | NULL |  |
| heading_2_size | varchar(10) | YES |  | NULL |  |
| heading_3_size | varchar(10) | YES |  | NULL |  |
| description_size | varchar(10) | YES |  | NULL |  |
| thankyou_heading_size | varchar(10) | YES |  | NULL |  |
| thankyou_text_size | varchar(10) | YES |  | NULL |  |
| finish_button_text | varchar(500) | YES |  | Finish |  |
| finish_button_text_color | varchar(20) | YES |  | #6b7280 |  |
| finish_button_bg_color | varchar(20) | YES |  | #f3f4f6 |  |
| require_qr | tinyint(1) | YES |  | 1 |  |

## spotreg_station_fields (7 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| station_id | int | NO | MUL | NULL |  |
| field_label | varchar(255) | YES |  | NULL |  |
| field_type | varchar(50) | YES |  | text |  |
| field_options | json | YES |  | NULL |  |
| is_required | tinyint(1) | YES |  | 0 |  |
| field_order | int | YES |  | 0 |  |

## spotreg_stations (11 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | NO | MUL | NULL |  |
| station_name | varchar(255) | NO |  | NULL |  |
| station_code | varchar(40) | YES | UNI | NULL |  |
| station_order | int | YES |  | 0 |  |
| icon | varchar(16) | YES |  | NULL |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| image_url | varchar(500) | YES |  | NULL |  |
| is_active | tinyint(1) | YES |  | 1 |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## stack_settings (49 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| block_width | int | YES |  | 200 |  |
| block_height | int | YES |  | 30 |  |
| base_speed | decimal(4,2) | YES |  | 3.00 |  |
| speed_increase | decimal(4,2) | YES |  | 0.15 |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| block_color | varchar(20) | YES |  | #6366f1 |  |
| block_color_2 | varchar(20) | YES |  | #4f46e5 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| bg_color | varchar(20) | YES |  | #0f172a |  |
| primary_color | varchar(20) | YES |  | #6366f1 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_place_id | int | YES |  | NULL |  |
| sound_slice_id | int | YES |  | NULL |  |
| sound_gameover_id | int | YES |  | NULL |  |
| intro_text | text | YES |  | NULL |  |
| intro_text_color | varchar(20) | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue → |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| start_button_text_color | varchar(20) | YES |  | NULL |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| submit_button_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| continue_button_text_color | varchar(20) | YES |  | NULL |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| thankyou_subtitle | varchar(500) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## stickmaze_progress (9 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | NO | MUL | NULL |  |
| session_token | varchar(255) | NO |  | NULL |  |
| current_level | int | YES |  | 1 |  |
| completed_levels | json | YES |  | NULL |  |
| total_collectibles | int | YES |  | 0 |  |
| best_time | int | YES |  | NULL |  |
| last_played_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## stickmaze_settings (38 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| total_levels | int | YES |  | 50 |  |
| grid_size_min | int | YES |  | 5 |  |
| grid_size_max | int | YES |  | 20 |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| collectible_count | int | YES |  | 3 |  |
| collectible_label | varchar(100) | YES |  | ★ |  |
| collectible_images | json | YES |  | NULL |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_text | text | YES |  | NULL |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| intro_text | text | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| bg_color | varchar(20) | YES |  | #0f172a |  |
| primary_color | varchar(20) | YES |  | #6366f1 |  |
| wall_color | varchar(20) | YES |  | #64748b |  |
| path_color | varchar(20) | YES |  | #ffffff |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_collect_id | int | YES |  | NULL |  |
| sound_complete_id | int | YES |  | NULL |  |
| overlay_animation_in | varchar(50) | YES |  | flyFromBottom |  |
| overlay_animation_out | varchar(50) | YES |  | flyToTop |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue → |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## stressbuster_settings (64 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_3_color | varchar(20) | YES |  | #444444 |  |
| description_color | varchar(20) | YES |  | #666666 |  |
| custom_win_msg | varchar(500) | YES |  | NULL |  |
| try_again_btn_text | varchar(100) | YES |  | NULL |  |
| try_again_text_color | varchar(20) | YES |  | #ffffff |  |
| try_again_bg_color | varchar(20) | YES |  | NULL |  |
| continue_btn_text | varchar(100) | YES |  | NULL |  |
| continue_btn_text_color | varchar(20) | YES |  | #ffffff |  |
| continue_btn_bg_color | varchar(20) | YES |  | NULL |  |
| bg_color | varchar(20) | YES |  | #f4f6fb |  |
| primary_color | varchar(20) | YES |  | #9333ea |  |
| board_cell_color | varchar(20) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| meta_description | text | YES |  | NULL |  |
| sound_correct_id | int | YES |  | NULL |  |
| sound_wrong_id | int | YES |  | NULL |  |
| win_sound_id | int | YES |  | NULL |  |
| lose_sound_id | int | YES |  | NULL |  |
| game_mode | varchar(50) | YES |  | NULL |  |
| difficulty | varchar(50) | YES |  | NULL |  |
| target_count | int | YES |  | 20 |  |
| time_limit | int | YES |  | 0 |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | varchar(255) | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| start_button_text | varchar(100) | YES |  | NULL |  |
| start_button_text_color | varchar(20) | YES |  | #ffffff |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| thankyou_heading_text | varchar(500) | YES |  | NULL |  |
| thankyou_heading_color | varchar(20) | YES |  | NULL |  |
| thankyou_subtitle_text | varchar(500) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | NULL |  |
| submit_btn_text | varchar(100) | YES |  | NULL |  |
| submit_btn_text_color | varchar(20) | YES |  | #ffffff |  |
| submit_btn_bg_color | varchar(20) | YES |  | NULL |  |
| redirect_url | varchar(500) | YES |  | NULL |  |
| continue_now_btn_text | varchar(100) | YES |  | NULL |  |
| continue_now_btn_text_color | varchar(20) | YES |  | #ffffff |  |
| continue_now_btn_bg_color | varchar(20) | YES |  | NULL |  |
| click_limit | int | YES |  | 21 |  |
| timer_enabled | tinyint(1) | YES |  | 0 |  |
| show_click_count | tinyint(1) | YES |  | 1 |  |
| click_mode | varchar(50) | YES |  | NULL |  |
| frustration_enabled | tinyint(1) | YES |  | 0 |  |
| show_click_speed | tinyint(1) | YES |  | 0 |  |
| show_frustration_result | tinyint(1) | YES |  | 0 |  |
| cat_health | int | YES |  | 20 |  |
| millisecond_display | tinyint(1) | YES |  | 0 |  |
| frustration_mode | tinyint(1) | YES |  | 0 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| o_image_url | varchar(500) | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## sudoku_settings (44 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| difficulty | varchar(20) | YES |  | medium |  |
| grid_size | int | YES |  | 9 |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| bg_color | varchar(20) | YES |  | #0f172a |  |
| primary_color | varchar(20) | YES |  | #3b82f6 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_correct_id | int | YES |  | NULL |  |
| sound_wrong_id | int | YES |  | NULL |  |
| intro_text | text | YES |  | NULL |  |
| intro_text_color | varchar(20) | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue → |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| start_button_text_color | varchar(20) | YES |  | NULL |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| submit_button_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| continue_button_text_color | varchar(20) | YES |  | NULL |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| thankyou_subtitle | varchar(500) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## templates (7 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| name | varchar(255) | NO |  | NULL |  |
| client_id | int | YES |  | NULL |  |
| is_default | tinyint(1) | YES |  | 0 |  |
| config_json | json | YES |  | NULL |  |
| preview_image_url | varchar(500) | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## tetris_scores (7 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| settings_id | int | NO | MUL | NULL |  |
| player_id | varchar(100) | YES |  | NULL |  |
| score | int | YES |  | 0 |  |
| lines_cleared | int | YES |  | 0 |  |
| level | int | YES |  | 1 |  |
| timestamp | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## tetris_settings (49 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| grid_width | int | YES |  | 10 |  |
| grid_height | int | YES |  | 20 |  |
| block_colors | varchar(200) | YES |  | {"I":"#00f0f0","O":"#f0f000","T":"#a000f0","S":"#00f000","Z":"#f00000","J":"#0000f0","L":"#f0a000"} |  |
| level_speed_mult | decimal(4,2) | YES |  | 0.85 |  |
| starting_level | int | YES |  | 1 |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| bg_color | varchar(20) | YES |  | #1a1a2e |  |
| primary_color | varchar(20) | YES |  | #00f0f0 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_rotate_id | int | YES |  | NULL |  |
| sound_clear_id | int | YES |  | NULL |  |
| sound_drop_id | int | YES |  | NULL |  |
| sound_gameover_id | int | YES |  | NULL |  |
| intro_text | text | YES |  | NULL |  |
| intro_text_color | varchar(20) | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue → |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| start_button_text_color | varchar(20) | YES |  | NULL |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| submit_button_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| continue_button_text_color | varchar(20) | YES |  | NULL |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| thankyou_subtitle | varchar(500) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## tictactoe_multi_settings (41 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| intro_text | text | YES |  | NULL |  |
| intro_text_color | varchar(20) | YES |  | #444444 |  |
| outro_text | text | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | #444444 |  |
| thankyou_subtitle | varchar(500) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | #444444 |  |
| bg_color | varchar(20) | YES |  | #0f172a |  |
| primary_color | varchar(20) | YES |  | #6366f1 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| submit_button_text_color | varchar(20) | YES |  | #ffffff |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue Now → |  |
| continue_button_text_color | varchar(20) | YES |  | #ffffff |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| start_button_text_color | varchar(20) | YES |  | #ffffff |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| reveal_text | varchar(500) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## tictactoe_settings (54 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | NO | UNI | NULL |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| custom_win_msg | varchar(500) | YES |  | NULL |  |
| try_again_btn_text | varchar(255) | YES |  | NULL |  |
| bg_color | varchar(20) | YES |  | #1e293b |  |
| primary_color | varchar(20) | YES |  | #6366f1 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| enable_board_selection | tinyint(1) | YES |  | 0 |  |
| enable_level_selection | tinyint(1) | YES |  | 0 |  |
| board_size | varchar(20) | YES |  | 3 |  |
| difficulty | varchar(50) | YES |  | easy |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | varchar(500) | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| start_button_text | varchar(255) | YES |  | Start Game |  |
| start_button_text_color | varchar(20) | YES |  | #ffffff |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| sound_correct_id | int | YES |  | NULL |  |
| sound_wrong_id | int | YES |  | NULL |  |
| o_image_url | varchar(500) | YES |  | NULL |  |
| board_cell_color | varchar(20) | YES |  | #ffffff |  |
| continue_btn_text | varchar(255) | YES |  | NULL |  |
| continue_btn_text_color | varchar(20) | YES |  | #ffffff |  |
| continue_btn_bg_color | varchar(20) | YES |  | NULL |  |
| win_sound_id | int | YES |  | NULL |  |
| lose_sound_id | int | YES |  | NULL |  |
| thankyou_heading_text | varchar(500) | YES |  | NULL |  |
| thankyou_heading_color | varchar(20) | YES |  | #1a1a2e |  |
| thankyou_subtitle_text | varchar(500) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | #444444 |  |
| submit_btn_text | varchar(255) | YES |  | NULL |  |
| submit_btn_text_color | varchar(20) | YES |  | #ffffff |  |
| submit_btn_bg_color | varchar(20) | YES |  | #000000 |  |
| redirect_url | varchar(500) | YES |  | NULL |  |
| continue_now_btn_text | varchar(255) | YES |  | NULL |  |
| continue_now_btn_text_color | varchar(20) | YES |  | #ffffff |  |
| continue_now_btn_bg_color | varchar(20) | YES |  | #000000 |  |
| try_again_text_color | varchar(20) | YES |  | #ffffff |  |
| try_again_bg_color | varchar(20) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |

## tower_settings (17 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| target_score | int | YES |  | 1000 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| bg_color | varchar(20) | YES |  | #f95240 |  |
| primary_color | varchar(20) | YES |  | #ff735c |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## trusted_devices (6 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| user_id | int | NO | MUL | NULL |  |
| device_token | varchar(255) | NO | UNI | NULL |  |
| ip_last_seen | varchar(50) | YES |  | NULL |  |
| last_login | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## typer_settings (40 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| fall_speed | int | YES |  | 2 |  |
| max_simultaneous | int | YES |  | 3 |  |
| difficulty_mode | varchar(20) | YES |  | progressive |  |
| time_limit_seconds | int | YES |  | 60 |  |
| max_misses | int | YES |  | 5 |  |
| target_words | int | YES |  | 0 |  |
| word_category | varchar(50) | YES |  | mixed |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| bg_color | varchar(20) | YES |  | #0f172a |  |
| primary_color | varchar(20) | YES |  | #6366f1 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_correct_id | int | YES |  | NULL |  |
| sound_wrong_id | int | YES |  | NULL |  |
| sound_combo_id | int | YES |  | NULL |  |
| sound_gameover_id | int | YES |  | NULL |  |
| intro_text | text | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue Now → |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## typer_words (6 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | NO | MUL | NULL |  |
| word_text | varchar(255) | NO |  | NULL |  |
| difficulty | varchar(20) | YES |  | medium |  |
| word_order | int | YES |  | 0 |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## users (6 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| name | varchar(100) | YES |  | NULL |  |
| email | varchar(150) | YES | UNI | NULL |  |
| password | varchar(255) | YES |  | NULL |  |
| role | varchar(50) | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## whackamole_scores (6 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| settings_id | int | NO | MUL | NULL |  |
| player_id | varchar(100) | YES |  | NULL |  |
| score | int | YES |  | 0 |  |
| moles_whacked | int | YES |  | 0 |  |
| timestamp | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## whackamole_settings (48 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| grid_size | int | YES |  | 3 |  |
| mole_count | int | YES |  | 3 |  |
| mole_time_ms | int | YES |  | 1000 |  |
| game_duration_sec | int | YES |  | 30 |  |
| difficulty | varchar(20) | YES |  | medium |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| bg_color | varchar(20) | YES |  | #0f172a |  |
| primary_color | varchar(20) | YES |  | #f59e0b |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_whack_id | int | YES |  | NULL |  |
| sound_miss_id | int | YES |  | NULL |  |
| sound_gameover_id | int | YES |  | NULL |  |
| intro_text | text | YES |  | NULL |  |
| intro_text_color | varchar(20) | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue → |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| start_button_text_color | varchar(20) | YES |  | NULL |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| submit_button_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| continue_button_text_color | varchar(20) | YES |  | NULL |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| thankyou_subtitle | varchar(500) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## wordscramble_settings (45 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| rounds | int | YES |  | 10 |  |
| time_per_word | int | YES |  | 30 |  |
| difficulty | varchar(20) | YES |  | medium |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| bg_color | varchar(20) | YES |  | #0f172a |  |
| primary_color | varchar(20) | YES |  | #8b5cf6 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_correct_id | int | YES |  | NULL |  |
| sound_wrong_id | int | YES |  | NULL |  |
| intro_text | text | YES |  | NULL |  |
| intro_text_color | varchar(20) | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| outro_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue → |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| start_button_text_color | varchar(20) | YES |  | NULL |  |
| start_button_bg_color | varchar(20) | YES |  | NULL |  |
| submit_button_text_color | varchar(20) | YES |  | NULL |  |
| submit_button_bg_color | varchar(20) | YES |  | NULL |  |
| continue_button_text_color | varchar(20) | YES |  | NULL |  |
| continue_button_bg_color | varchar(20) | YES |  | NULL |  |
| thankyou_subtitle | varchar(500) | YES |  | NULL |  |
| thankyou_subtitle_color | varchar(20) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## wordscramble_words (6 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | NO | MUL | NULL |  |
| word_text | varchar(255) | NO |  | NULL |  |
| hint_text | varchar(500) | YES |  | NULL |  |
| word_order | int | YES |  | 0 |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

## wordsearch_settings (35 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | YES | UNI | NULL |  |
| grid_rows | int | YES |  | 12 |  |
| grid_cols | int | YES |  | 12 |  |
| show_timer | tinyint(1) | YES |  | 1 |  |
| time_limit_seconds | int | YES |  | 0 |  |
| allow_hints | tinyint(1) | YES |  | 1 |  |
| heading_1 | varchar(500) | YES |  | NULL |  |
| heading_2 | varchar(500) | YES |  | NULL |  |
| heading_3 | varchar(500) | YES |  | NULL |  |
| description_text | text | YES |  | NULL |  |
| heading_1_color | varchar(20) | YES |  | #1a1a2e |  |
| heading_2_color | varchar(20) | YES |  | #666666 |  |
| heading_3_color | varchar(20) | YES |  | #777777 |  |
| description_color | varchar(20) | YES |  | #888888 |  |
| bg_color | varchar(20) | YES |  | #f8f8ff |  |
| primary_color | varchar(20) | YES |  | #6366f1 |  |
| bg_image_url | varchar(500) | YES |  | NULL |  |
| thankyou_bg_image_url | varchar(500) | YES |  | NULL |  |
| game_logo_url | varchar(500) | YES |  | NULL |  |
| submit_confirm_gif_url | varchar(500) | YES |  | NULL |  |
| font_family | varchar(100) | YES |  | DM Sans |  |
| sound_correct_id | int | YES |  | NULL |  |
| sound_wrong_id | int | YES |  | NULL |  |
| intro_text | text | YES |  | NULL |  |
| outro_text | text | YES |  | NULL |  |
| submit_button_text | varchar(500) | YES |  | NULL |  |
| continue_button_text | varchar(100) | YES |  | Continue Now → |  |
| start_button_text | varchar(500) | YES |  | NULL |  |
| terms_enabled | tinyint(1) | YES |  | 0 |  |
| terms_text | text | YES |  | NULL |  |
| terms_url | varchar(500) | YES |  | NULL |  |
| meta_description | text | YES |  | NULL |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |
| updated_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |

## wordsearch_words (6 columns)
| column | type | null | key | default | extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| game_id | int | NO | MUL | NULL |  |
| word_text | varchar(255) | NO |  | NULL |  |
| clue_text | text | YES |  | NULL |  |
| word_order | int | YES |  | 0 |  |
| created_at | timestamp | YES |  | CURRENT_TIMESTAMP | DEFAULT_GENERATED |

