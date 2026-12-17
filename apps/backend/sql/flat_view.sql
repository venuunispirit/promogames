Your flat sheet, produced on demand from the normalised tables (nothing is stored twice):
CREATE OR REPLACE VIEW v_game_content_flat AS
SELECT  c.company_name   AS client_name,
        g.name           AS game_name,
        gt.code          AS game_type,          -- quiz, survey, ... (replaces the 1/0 flag columns)
        (gt.code = 'quiz') AS is_quiz,
        q.id             AS question_id,
        q.question_text,
        o.id             AS option_id,
        o.option_text,
        o.is_correct     AS correct_option
FROM    games g
JOIN    clients    c  ON c.id  = g.client_id
JOIN    game_types gt ON gt.id = g.game_type_id
JOIN    questions  q  ON q.game_id = g.id
JOIN    options    o  ON o.question_id = q.id
ORDER BY c.company_name, g.name, q.position, o.position;