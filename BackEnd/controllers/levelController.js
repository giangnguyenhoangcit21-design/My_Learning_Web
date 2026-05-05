const { db, query } = require('../config/db');

exports.getLevels = (req, res) => {
    const sql = `SELECT DISTINCT q.level_id, l.level_name, l.level_icon FROM lesson_questions q LEFT JOIN levels l ON q.level_id = l.level_id ORDER BY q.level_id ASC`;
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ message: "Server Error" });
        res.json(results);
    });
};

exports.getLevelLessons = (req, res) => {
    const levelId = req.params.levelId;
    const sql = `SELECT q.id as q_id, q.question_text, q.image_url, o.option_text, o.is_correct FROM lesson_questions q JOIN lesson_options o ON q.id = o.question_id WHERE q.level_id = ? ORDER BY q.id`;
    db.query(sql, [levelId], (err, results) => {
        if (err) return res.status(500).json({ message: "Server Error" });
        const questionsMap = new Map();
        results.forEach(row => {
            if (!questionsMap.has(row.q_id)) questionsMap.set(row.q_id, { q: row.question_text, img: row.image_url, correct: "", wrongs: [] });
            const question = questionsMap.get(row.q_id);
            if (row.is_correct) question.correct = row.option_text; else question.wrongs.push(row.option_text);
        });
        res.json(Array.from(questionsMap.values()));
    });
};

exports.getLevelById = async (req, res) => {
    const levelId = req.params.id;
    try {
        const levelDetails = await query("SELECT * FROM levels WHERE level_id = ?", [levelId]);
        if (levelDetails.length === 0) return res.status(404).json({ message: "Level not found" });

        const questions = await query("SELECT id, question_text as questionText, image_url as imageUrl FROM lesson_questions WHERE level_id = ? ORDER BY id ASC", [levelId]);
        for (let i = 0; i < questions.length; i++) {
            questions[i].options = await query("SELECT option_text as text, is_correct as isCorrect FROM lesson_options WHERE question_id = ? ORDER BY id ASC", [questions[i].id]);
        }
        res.json({ levelId: levelDetails[0].level_id, levelName: levelDetails[0].level_name, levelIcon: levelDetails[0].level_icon, questions });
    } catch (err) {
        console.error("Fetch level error:", err);
        res.status(500).json({ message: "Server Error!" });
    }
};