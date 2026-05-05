USE project_db;

CREATE TABLE IF NOT EXISTS shop_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description VARCHAR(255),
    price INT NOT NULL,
    image_url TEXT,
    tag VARCHAR(50),
    color_bg VARCHAR(20),
    color_main VARCHAR(20)
);

INSERT INTO shop_items (name, description, price, image_url, tag, color_bg, color_main) VALUES 
('Smart Owl', 'Helps with difficult words!', 50, 'https://cdn-icons-png.flaticon.com/512/616/616430.png', 'WISDOM', '#e0e7ff', '#6366f1'),
('Happy Penguin', 'Makes learning super cool!', 100, 'https://cdn-icons-png.flaticon.com/512/2201/2201570.png', 'FUN', '#e0f2fe', '#0ea5e9'),
('Cool Lion', 'Roar your way to success!', 200, 'https://cdn-icons-png.flaticon.com/512/616/616412.png', 'BRAVERY', '#fef9c3', '#eab308');




USE project_db;
DELETE FROM shop_items WHERE id = 4;
ALTER TABLE shop_items AUTO_INCREMENT = 4;