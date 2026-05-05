const { db, query } = require('../config/db');

exports.addLevel = async (req, res) => {
    const { levelId, levelName, levelIcon, questions } = req.body;
    if (!questions || questions.length !== 5) return res.status(400).json({ message: "Exactly 5 questions required!" });

    try {
        await query("REPLACE INTO levels (level_id, level_name, level_icon) VALUES (?, ?, ?)", [levelId, levelName, levelIcon]);
        for (const q of questions) {
            const result = await query("INSERT INTO lesson_questions (level_id, question_text, image_url) VALUES (?, ?, ?)", [levelId, q.questionText, q.imageUrl]);
            const optionValues = q.options.map(opt => [result.insertId, opt.text, opt.isCorrect]);
            await query("INSERT INTO lesson_options (question_id, option_text, is_correct) VALUES ?", [optionValues]);
        }
        res.json({ message: `Level ${levelId} (${levelName}) created successfully!` });
    } catch (err) {
        console.error("Admin add level error:", err);
        res.status(500).json({ message: "Server Error!" });
    }
};

exports.editLevel = async (req, res) => {
    const editLevelId = req.params.id;
    const { levelId, levelName, levelIcon, questions } = req.body;
    if (!questions || questions.length !== 5) return res.status(400).json({ message: "Exactly 5 questions required!" });

    try {
        await query("DELETE FROM lesson_options WHERE question_id IN (SELECT id FROM lesson_questions WHERE level_id = ?)", [editLevelId]);
        await query("DELETE FROM lesson_questions WHERE level_id = ?", [editLevelId]);
        await query("REPLACE INTO levels (level_id, level_name, level_icon) VALUES (?, ?, ?)", [levelId, levelName, levelIcon]);
        if (editLevelId != levelId) await query("DELETE FROM levels WHERE level_id = ?", [editLevelId]);

        for (const q of questions) {
            const result = await query("INSERT INTO lesson_questions (level_id, question_text, image_url) VALUES (?, ?, ?)", [levelId, q.questionText, q.imageUrl]);
            const optionValues = q.options.map(opt => [result.insertId, opt.text, opt.isCorrect]);
            await query("INSERT INTO lesson_options (question_id, option_text, is_correct) VALUES ?", [optionValues]);
        }
        res.json({ message: `Level ${levelId} (${levelName}) updated successfully!` });
    } catch (err) {
        console.error("Admin edit level error:", err);
        res.status(500).json({ message: "Server Error!" });
    }
};

exports.deleteLevel = async (req, res) => {
    const levelId = req.params.id;
    try {
        await query("DELETE FROM lesson_options WHERE question_id IN (SELECT id FROM lesson_questions WHERE level_id = ?)", [levelId]);
        await query("DELETE FROM lesson_questions WHERE level_id = ?", [levelId]);
        await query("DELETE FROM levels WHERE level_id = ?", [levelId]);
        res.json({ message: "Level deleted successfully!" });
    } catch (err) {
        console.error("Delete level error:", err);
        res.status(500).json({ message: "Server Error!" });
    }
};

exports.addShopItem = (req, res) => {
    const { name, price, imageUrl, description, tag, colorBg, colorMain } = req.body;
    if (!name || !price || !imageUrl) return res.status(400).json({ message: "Name, Price, and Image are required!" });
    const sql = `INSERT INTO shop_items (name, price, image_url, description, tag, color_bg, color_main) VALUES (?, ?, ?, ?, ?, ?, ?)`;
    db.query(sql, [name, price, imageUrl, description, tag, colorBg, colorMain], (err) => {
        if (err) return res.status(500).json({ message: "Server Error!" });
        res.json({ message: "Shop item added successfully!" });
    });
};

exports.editShopItem = (req, res) => {
    const itemId = req.params.id;
    const { name, price, imageUrl, description, tag, colorBg, colorMain } = req.body;
    if (!name || !price || !imageUrl) return res.status(400).json({ message: "Name, Price, and Image are required!" });
    const sql = `UPDATE shop_items SET name = ?, price = ?, image_url = ?, description = ?, tag = ?, color_bg = ?, color_main = ? WHERE id = ?`;
    db.query(sql, [name, price, imageUrl, description, tag, colorBg, colorMain, itemId], (err) => {
        if (err) return res.status(500).json({ message: "Server Error!" });
        res.json({ message: "Shop item updated successfully!" });
    });
};

exports.deleteShopItem = async (req, res) => {
    const itemId = req.params.id;
    try {
        await query("DELETE FROM user_inventory WHERE item_url IN (SELECT image_url FROM shop_items WHERE id = ?)", [itemId]);
        await query("DELETE FROM shop_items WHERE id = ?", [itemId]);
        res.json({ message: "Shop item deleted successfully!" });
    } catch (err) {
        console.error("Delete shop item error:", err);
        res.status(500).json({ message: "Server Error!" });
    }
};