USE project_db;

CREATE TABLE IF NOT EXISTS levels (
    level_id INT PRIMARY KEY,
    level_name VARCHAR(255),
    level_icon VARCHAR(50)
);

INSERT INTO levels (level_id, level_name, level_icon) VALUES
(1, 'Fruits', 'nutrition'),
(2, 'Animals', 'pets'),
(3, 'Colors', 'palette'),
(4, 'Vehicles', 'directions_car'),
(5, 'School', 'school'),
(6, 'Body Parts', 'accessibility_new'),
(7, 'Clothes', 'checkroom'),
(8, 'Food', 'restaurant'),
(9, 'House', 'chair'),
(10, 'Jobs', 'work')
ON DUPLICATE KEY UPDATE level_name=level_name;




DELETE FROM levels WHERE level_id = 11;