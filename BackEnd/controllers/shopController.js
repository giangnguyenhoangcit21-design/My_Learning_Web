const { db } = require('../config/db');

exports.getShopItems = (req, res) => {
    db.query("SELECT * FROM shop_items ORDER BY price ASC", (err, results) => {
        if (err) return res.status(500).json({ message: "Server Error" });
        res.json(results);
    });
};

exports.buyItem = (req, res) => {
    const { userId, cost, itemUrl } = req.body;
    db.query("UPDATE users SET stars = stars - ? WHERE id = ? AND stars >= ?", [cost, userId, cost], (err, result) => {
        if (err) return res.status(500).json({ message: "Server Error" });
        if (result.affectedRows === 0) return res.status(400).json({ message: "Not enough stars!" });

        db.query("INSERT INTO user_inventory (user_id, item_url) VALUES (?, ?)", [userId, itemUrl], (err) => {
            if (err) return res.status(500).json({ message: "Error saving item" });
            res.json({ message: "Purchase successful!" });
        });
    });
};

exports.equipItem = (req, res) => {
    const { userId, avatarUrl } = req.body;
    db.query("UPDATE users SET avatar_url = ? WHERE id = ?", [avatarUrl, userId], (err) => {
        if (err) return res.status(500).json({ message: "Server Error" });
        res.json({ message: "Avatar equipped!" });
    });
};