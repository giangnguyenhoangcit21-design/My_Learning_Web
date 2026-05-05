const mysql = require('mysql2');
require('dotenv').config();

const db = mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER || 'project',
    password: process.env.DB_PASS || '123456',
    database: process.env.DB_NAME || 'project_db',
    port: process.env.DB_PORT || 3306
});

db.connect(err => {
    if (err) console.error('MySQL Connection Failed:', err);
    else console.log('MySQL Connected Successfully');
});

const query = (sql, params) => {
    return new Promise((resolve, reject) => {
        db.query(sql, params, (err, result) => {
            if (err) reject(err);
            else resolve(result);
        });
    });
};

module.exports = { db, query };