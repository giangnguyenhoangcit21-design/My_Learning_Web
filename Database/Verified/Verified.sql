USE project_db;

ALTER TABLE users ADD COLUMN is_verified TINYINT(1) NOT NULL DEFAULT 0;
ALTER TABLE users ADD COLUMN verify_token VARCHAR(64) DEFAULT NULL;
UPDATE users SET is_verified = 1 WHERE email = 'admin@gmail.com';
