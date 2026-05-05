const { db } = require('../config/db');

exports.getPlacementTest = (req, res) => {
    const sql = `SELECT q.id as q_id, q.stage, q.question_text, q.highlight_word, o.option_text, o.image_url, o.is_correct FROM placement_questions q JOIN placement_options o ON q.id = o.question_id ORDER BY q.stage, q.id`;
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ message: "Server Error" });
        const formattedData = { stage1: { questions: [] }, stage2: { questions: [] } };
        const tempMap = new Map();
        results.forEach(row => {
            if (!tempMap.has(row.q_id)) tempMap.set(row.q_id, { id: row.q_id, stage: row.stage, questionText: row.question_text, highlightWord: row.highlight_word, options: [] });
            tempMap.get(row.q_id).options.push({ text: row.option_text, image: row.image_url, isCorrect: row.is_correct === 1 });
        });
        tempMap.forEach(q => {
            if (q.stage === 1) formattedData.stage1.questions.push(q);
            else if (q.stage === 2) formattedData.stage2.questions.push(q);
        });
        res.json(formattedData);
    });
};

exports.getUser = (req, res) => {
    const userId = req.params.id;
    db.query("SELECT stars, current_level, avatar_url FROM users WHERE id = ?", [userId], (err, result) => {
        if (err) return res.status(500).json({ message: "Server Error" });
        if (result.length === 0) return res.status(404).json({ message: "User not found" });
        res.json(result[0]);
    });
};

exports.updateProgress = (req, res) => {
    const { userId, level, playedLevel, stars, timeTaken } = req.body;
    const updateUserOnly = (addedTime) => {
        let sql, params;
        if (addedTime !== undefined && addedTime !== 0) {
            sql = "UPDATE users SET current_level = GREATEST(current_level, ?), stars = ?, total_time = total_time + ? WHERE id = ?";
            params = [level, stars, addedTime, userId];
        } else {
            sql = "UPDATE users SET current_level = GREATEST(current_level, ?), stars = ? WHERE id = ?";
            params = [level, stars, userId];
        }
        db.query(sql, params, (err, result) => {
            if (err) return res.status(500).json({ message: "Error saving progress" });
            res.json({ message: "Progress saved successfully!" });
        });
    };

    if (timeTaken !== undefined && playedLevel !== undefined) {
        db.query("SELECT best_time FROM user_level_records WHERE user_id = ? AND level_id = ?", [userId, playedLevel], (err, records) => {
            if (err) return res.status(500).json({ message: "Database Error" });
            if (records.length > 0) {
                const oldBest = records[0].best_time;
                if (timeTaken < oldBest) {
                    const diff = timeTaken - oldBest; 
                    db.query("UPDATE user_level_records SET best_time = ? WHERE user_id = ? AND level_id = ?", [timeTaken, userId, playedLevel], (err) => {
                        if (err) return res.status(500).json({ message: "Error saving level record" });
                        updateUserOnly(diff);
                    });
                } else updateUserOnly(0);
            } else {
                db.query("INSERT INTO user_level_records (user_id, level_id, best_time) VALUES (?, ?, ?)", [userId, playedLevel, timeTaken], (err) => {
                    if (err) return res.status(500).json({ message: "Error inserting level record" });
                    updateUserOnly(timeTaken);
                });
            }
        });
    } else updateUserOnly(timeTaken !== undefined ? timeTaken : 0);
};

exports.getLevelRecords = (req, res) => {
    const userId = req.params.userId;
    db.query("SELECT level_id, best_time FROM user_level_records WHERE user_id = ?", [userId], (err, results) => {
        if (err) return res.status(500).json({ message: "Database Error" });
        res.json(results);
    });
};

exports.getLeaderboard = (req, res) => {
    const userId = req.query.userId;
    const sql = "SELECT id, name, avatar_url, current_level, stars, IFNULL(total_time, 0) as total_time FROM users WHERE role != 'admin' ORDER BY stars DESC, total_time ASC, id ASC LIMIT 10";
    db.query(sql, (err, topPlayers) => {
        if (err) return res.status(500).json({ message: "Database Error" });
        if (!userId) return res.json({ topPlayers, currentUserRank: null });

        db.query("SELECT id, role, stars, IFNULL(total_time, 0) as total_time FROM users WHERE id = ?", [userId], (err, userRows) => {
            if (err || userRows.length === 0 || userRows[0].role === 'admin') return res.json({ topPlayers, currentUserRank: null });

            const { id: queryUserId, stars, total_time } = userRows[0];
            const rankSql = "SELECT COUNT(*) + 1 as user_rank FROM users WHERE (stars > ? OR (stars = ? AND IFNULL(total_time, 0) < ?) OR (stars = ? AND IFNULL(total_time, 0) = ? AND id < ?)) AND role != 'admin'";
            db.query(rankSql, [stars, stars, total_time, stars, total_time, queryUserId], (err, rankRows) => {
                res.json({ topPlayers, currentUserRank: { rank: rankRows ? rankRows[0].user_rank : null, stars, total_time } });
            });
        });
    });
};