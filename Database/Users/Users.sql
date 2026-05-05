USE project_db;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    age INT,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('user', 'admin') DEFAULT 'user',
    current_level INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

USE project_db;

ALTER TABLE users 
ADD COLUMN stars INT DEFAULT 0,
ADD COLUMN avatar_url VARCHAR(500) DEFAULT 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFg_6vjQq2KM57RSaUVM9sGXImwpM17cAUjkVHljliwhmdhw79OwfnAvv_Vs3riJJMlr4jrSR2V9dcrAB0VBaLbn3dgwXDRHfSU5lOBuNB8NCM4K2DtUMEwfv--kHiFCbNzBNfY7Mj79TZ_DRhPuWBj_pB3sAGFVoLlqyTWVtoR5Yhxqk1Sjrj4iCQsVMrCGqKaTDatk9B13myvR5wWR38jG5HiY49z8QMG3LcmmPxEhkN6Gg-QGmKTWUgV9w6_Zu6252Ad4cLeMlX';

CREATE TABLE IF NOT EXISTS user_inventory (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    item_url VARCHAR(500) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
	
USE project_db;

UPDATE users 
SET role = 'admin' 
WHERE email = 'admin@gmail.com'; 

USE project_db;

ALTER TABLE users 
ADD COLUMN reset_token VARCHAR(255) DEFAULT NULL,
ADD COLUMN reset_token_expiry BIGINT DEFAULT NULL;

USE project_db;
DELETE FROM users WHERE email = 'nhg3112003@gmail.com'; -- Delete

USE project_db;
ALTER TABLE users ADD COLUMN total_time INT DEFAULT 0;

USE project_db;
CREATE TABLE IF NOT EXISTS user_level_records (
  id int NOT NULL AUTO_INCREMENT,
  user_id int NOT NULL,
  level_id int NOT NULL,
  best_time int NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY user_level (user_id, level_id),
  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
