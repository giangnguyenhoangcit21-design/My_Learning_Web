USE project_db;

CREATE TABLE lesson_questions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    level_id INT NOT NULL,
    question_text VARCHAR(255),
    image_url TEXT
);

CREATE TABLE lesson_options (
    id INT AUTO_INCREMENT PRIMARY KEY,
    question_id INT,
    option_text VARCHAR(100),
    is_correct BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (question_id) REFERENCES lesson_questions(id) ON DELETE CASCADE
);

-- LEVEL 1: FRUITS
INSERT INTO lesson_questions (id, level_id, question_text, image_url) VALUES 
(1, 1, 'What fruit is this?', 'https://cdn-icons-png.flaticon.com/512/415/415733.png'),
(2, 1, 'What is this?', 'https://cdn-icons-png.flaticon.com/512/831/831896.png'),
(3, 1, 'What fruit is this?', 'https://cdn-icons-png.flaticon.com/512/6866/6866499.png'),
(4, 1, 'What is this red fruit?', 'https://cdn-icons-png.flaticon.com/512/7315/7315465.png'),
(5, 1, 'What is this big fruit?', 'https://cdn-icons-png.flaticon.com/512/5582/5582706.png');

INSERT INTO lesson_options (question_id, option_text, is_correct) VALUES
(1, 'Apple', 1), (1, 'Banana', 0), (1, 'Grape', 0),
(2, 'Banana', 1), (2, 'Apple', 0), (2, 'Orange', 0),
(3, 'Orange', 1), (3, 'Pear', 0), (3, 'Peach', 0),
(4, 'Strawberry', 1), (4, 'Cherry', 0), (4, 'Melon', 0),
(5, 'Watermelon', 1), (5, 'Lemon', 0), (5, 'Kiwi', 0);

-- LEVEL 2: ANIMALS
INSERT INTO lesson_questions (id, level_id, question_text, image_url) VALUES 
(6, 2, 'What animal says "Woof"?', 'https://cdn-icons-png.flaticon.com/512/1998/1998627.png'),
(7, 2, 'What animal says "Meow"?', 'https://cdn-icons-png.flaticon.com/512/1998/1998592.png'),
(8, 2, 'Who is the King of Jungle?', 'https://cdn-icons-png.flaticon.com/512/3065/3065729.png'),
(9, 2, 'What animal is this?', 'https://cdn-icons-png.flaticon.com/512/1998/1998747.png'),
(10, 2, 'What is this big animal?', 'https://cdn-icons-png.flaticon.com/512/7743/7743300.png');

INSERT INTO lesson_options (question_id, option_text, is_correct) VALUES
(6, 'Dog', 1), (6, 'Cat', 0), (6, 'Mouse', 0),
(7, 'Cat', 1), (7, 'Dog', 0), (7, 'Bird', 0),
(8, 'Lion', 1), (8, 'Tiger', 0), (8, 'Bear', 0),
(9, 'Penguin', 1), (9, 'Duck', 0), (9, 'Chicken', 0),
(10, 'Elephant', 1), (10, 'Rhino', 0), (10, 'Zebra', 0);

-- LEVEL 3: COLORS
INSERT INTO lesson_questions (id, level_id, question_text, image_url) VALUES 
(11, 3, 'What color is this?', 'https://img.icons8.com/emoji/480/red-circle-emoji.png'),
(12, 3, 'What color is this?', 'https://img.icons8.com/emoji/480/blue-circle-emoji.png'),
(13, 3, 'What color is this?', 'https://img.icons8.com/emoji/480/green-circle-emoji.png'),
(14, 3, 'What color is this?', 'https://img.icons8.com/emoji/480/yellow-circle-emoji.png'),
(15, 3, 'What color is this?', 'https://cdn-icons-png.flaticon.com/512/13814/13814740.png');

INSERT INTO lesson_options (question_id, option_text, is_correct) VALUES
(11, 'Red', 1), (11, 'Blue', 0), (11, 'Green', 0),
(12, 'Blue', 1), (12, 'Red', 0), (12, 'Yellow', 0),
(13, 'Green', 1), (13, 'Purple', 0), (13, 'Orange', 0),
(14, 'Yellow', 1), (14, 'Black', 0), (14, 'Pink', 0),
(15, 'Pink', 1), (15, 'Gray', 0), (15, 'Brown', 0);

-- LEVEL 4: VEHICLES
INSERT INTO lesson_questions (id, level_id, question_text, image_url) VALUES 
(16, 4, 'What vehicle is this?', 'https://cdn-icons-png.flaticon.com/512/3097/3097180.png'),
(17, 4, 'What is this?', 'https://cdn-icons-png.flaticon.com/512/416/416597.png'),
(18, 4, 'What has two wheels?', 'https://cdn-icons-png.flaticon.com/512/9842/9842386.png'),
(19, 4, 'What flies in the sky?', 'https://cdn-icons-png.flaticon.com/512/10521/10521422.png'),
(20, 4, 'What floats on water?', 'https://cdn-icons-png.flaticon.com/512/1397/1397519.png');

INSERT INTO lesson_options (question_id, option_text, is_correct) VALUES
(16, 'Car', 1), (16, 'Bus', 0), (16, 'Bike', 0),
(17, 'Bus', 1), (17, 'Car', 0), (17, 'Train', 0),
(18, 'Bicycle', 1), (18, 'Car', 0), (18, 'Plane', 0),
(19, 'Airplane', 1), (19, 'Boat', 0), (19, 'Rocket', 0),
(20, 'Boat', 1), (20, 'Car', 0), (20, 'Bus', 0);

-- LEVEL 5: SCHOOL
INSERT INTO lesson_questions (id, level_id, question_text, image_url) VALUES 
(21, 5, 'What do you read?', 'https://cdn-icons-png.flaticon.com/512/3330/3330314.png'),
(22, 5, 'What do you write with?', 'https://cdn-icons-png.flaticon.com/512/2280/2280532.png'),
(23, 5, 'What is this?', 'https://cdn-icons-png.flaticon.com/512/3429/3429142.png'),
(24, 5, 'What is this?', 'https://cdn-icons-png.flaticon.com/512/595/595732.png'),
(25, 5, 'What cleans mistakes?', 'https://cdn-icons-png.flaticon.com/512/1076/1076334.png');

INSERT INTO lesson_options (question_id, option_text, is_correct) VALUES
(21, 'Book', 1), (21, 'Pen', 0), (21, 'Ruler', 0),
(22, 'Pencil', 1), (22, 'Eraser', 0), (22, 'Bag', 0),
(23, 'Bag', 1), (23, 'Desk', 0), (23, 'Chair', 0),
(24, 'Ruler', 1), (24, 'Pen', 0), (24, 'Book', 0),
(25, 'Eraser', 1), (25, 'Pencil', 0), (25, 'Paper', 0);

-- LEVEL 6: BODY PARTS
INSERT INTO lesson_questions (id, level_id, question_text, image_url) VALUES 
(26, 6, 'What do you see with?', 'https://cdn-icons-png.flaticon.com/512/822/822102.png'),
(27, 6, 'What do you smell with?', 'https://cdn-icons-png.flaticon.com/512/10509/10509975.png'),
(28, 6, 'What do you eat with?', 'https://cdn-icons-png.flaticon.com/512/7000/7000836.png'),
(29, 6, 'What is this?', 'https://cdn-icons-png.flaticon.com/512/2165/2165920.png'),
(30, 6, 'What do you walk with?', 'https://cdn-icons-png.flaticon.com/512/5018/5018299.png');

INSERT INTO lesson_options (question_id, option_text, is_correct) VALUES
(26, 'Eye', 1), (26, 'Nose', 0), (26, 'Ear', 0),
(27, 'Nose', 1), (27, 'Mouth', 0), (27, 'Hand', 0),
(28, 'Mouth', 1), (28, 'Foot', 0), (28, 'Eye', 0),
(29, 'Hand', 1), (29, 'Leg', 0), (29, 'Head', 0),
(30, 'Foot', 1), (30, 'Arm', 0), (30, 'Ear', 0);

-- LEVEL 7: CLOTHES
INSERT INTO lesson_questions (id, level_id, question_text, image_url) VALUES 
(31, 7, 'What is this?', 'https://cdn-icons-png.flaticon.com/512/1867/1867565.png'),
(32, 7, 'What goes on your head?', 'https://cdn-icons-png.flaticon.com/512/1974/1974214.png'),
(33, 7, 'What goes on your feet?', 'https://cdn-icons-png.flaticon.com/512/4750/4750985.png'),
(34, 7, 'What is this?', 'https://cdn-icons-png.flaticon.com/512/2682/2682178.png'),
(35, 7, 'What keeps feet warm?', 'https://cdn-icons-png.flaticon.com/512/843/843877.png');

INSERT INTO lesson_options (question_id, option_text, is_correct) VALUES
(31, 'T-Shirt', 1), (31, 'Dress', 0), (31, 'Hat', 0),
(32, 'Hat', 1), (32, 'Shoes', 0), (32, 'Socks', 0),
(33, 'Shoes', 1), (33, 'Shirt', 0), (33, 'Pants', 0),
(34, 'Dress', 1), (34, 'Skirt', 0), (34, 'Jacket', 0),
(35, 'Socks', 1), (35, 'Hat', 0), (35, 'Gloves', 0);

-- LEVEL 8: FOOD
INSERT INTO lesson_questions (id, level_id, question_text, image_url) VALUES 
(36, 8, 'What food is this?', 'https://cdn-icons-png.flaticon.com/512/1404/1404945.png'),
(37, 8, 'What is this?', 'https://cdn-icons-png.flaticon.com/512/3075/3075977.png'),
(38, 8, 'What is cold and sweet?', 'https://cdn-icons-png.flaticon.com/512/938/938063.png'),
(39, 8, 'What is this?', 'https://cdn-icons-png.flaticon.com/512/837/837560.png'),
(40, 8, 'What do you make sandwiches with?', 'https://cdn-icons-png.flaticon.com/512/4241/4241664.png');

INSERT INTO lesson_options (question_id, option_text, is_correct) VALUES
(36, 'Pizza', 1), (36, 'Burger', 0), (36, 'Fries', 0),
(37, 'Burger', 1), (37, 'Hotdog', 0), (37, 'Egg', 0),
(38, 'Ice Cream', 1), (38, 'Cake', 0), (38, 'Candy', 0),
(39, 'Egg', 1), (39, 'Milk', 0), (39, 'Bread', 0),
(40, 'Bread', 1), (40, 'Rice', 0), (40, 'Noodle', 0);

-- LEVEL 9: HOUSE
INSERT INTO lesson_questions (id, level_id, question_text, image_url) VALUES 
(41, 9, 'What do you sit on?', 'https://cdn-icons-png.flaticon.com/512/2944/2944135.png'),
(42, 9, 'What is this?', 'https://cdn-icons-png.flaticon.com/512/1663/1663945.png'),
(43, 9, 'What do you sleep on?', 'https://cdn-icons-png.flaticon.com/512/2283/2283945.png'),
(44, 9, 'What gives light?', 'https://cdn-icons-png.flaticon.com/512/1588/1588456.png'),
(45, 9, 'What do you open?', 'https://cdn-icons-png.flaticon.com/512/1864/1864744.png');

INSERT INTO lesson_options (question_id, option_text, is_correct) VALUES
(41, 'Chair', 1), (41, 'Table', 0), (41, 'Bed', 0),
(42, 'Table', 1), (42, 'Sofa', 0), (42, 'Lamp', 0),
(43, 'Bed', 1), (43, 'Bath', 0), (43, 'Door', 0),
(44, 'Lamp', 1), (44, 'Fan', 0), (44, 'TV', 0),
(45, 'Door', 1), (45, 'Window', 0), (45, 'Roof', 0);

-- LEVEL 10: JOBS
INSERT INTO lesson_questions (id, level_id, question_text, image_url) VALUES 
(46, 10, 'Who helps sick people?', 'https://cdn-icons-png.flaticon.com/512/3304/3304567.png'),
(47, 10, 'Who teaches students?', 'https://cdn-icons-png.flaticon.com/512/1995/1995539.png'),
(48, 10, 'Who catches bad guys?', 'https://cdn-icons-png.flaticon.com/512/5600/5600529.png'),
(49, 10, 'Who cooks food?', 'https://cdn-icons-png.flaticon.com/512/1830/1830839.png'),
(50, 10, 'Who grows food?', 'https://cdn-icons-png.flaticon.com/512/7417/7417717.png');

INSERT INTO lesson_options (question_id, option_text, is_correct) VALUES
(46, 'Doctor', 1), (46, 'Teacher', 0), (46, 'Police', 0),
(47, 'Teacher', 1), (47, 'Chef', 0), (47, 'Farmer', 0),
(48, 'Police', 1), (48, 'Doctor', 0), (48, 'Pilot', 0),
(49, 'Chef', 1), (49, 'Artist', 0), (49, 'Driver', 0),
(50, 'Farmer', 1), (50, 'Singer', 0), (50, 'Actor', 0);


USE project_db;

DELETE FROM lesson_options WHERE question_id > 50; 
DELETE FROM lesson_questions WHERE id > 50;

ALTER TABLE lesson_questions AUTO_INCREMENT = 51;

ALTER TABLE lesson_options AUTO_INCREMENT = 151;