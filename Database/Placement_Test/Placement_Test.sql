USE project_db;

CREATE TABLE placement_questions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    stage INT NOT NULL,
    question_text VARCHAR(255),
    highlight_word VARCHAR(100)
);

CREATE TABLE placement_options (
    id INT AUTO_INCREMENT PRIMARY KEY,
    question_id INT,
    option_text VARCHAR(100),
    image_url TEXT,
    is_correct BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (question_id) REFERENCES placement_questions(id) ON DELETE CASCADE
);

-- STAGE 1
INSERT INTO placement_questions (id, stage, question_text, highlight_word) VALUES 
(1, 1, 'Which one is a', 'CAT'),
(2, 1, 'Which one is a', 'DOG'),
(3, 1, 'Which one is a', 'LION'),
(4, 1, 'Which one is a', 'BIRD'),
(5, 1, 'Which one is a', 'DUCK');

INSERT INTO placement_options (question_id, option_text, image_url, is_correct) VALUES
-- Q1: CAT
(1, 'Dog', 'https://cdn-icons-png.flaticon.com/512/1998/1998627.png', 0),
(1, 'Cat', 'https://cdn-icons-png.flaticon.com/512/1998/1998592.png', 1),
(1, 'Bird', 'https://cdn-icons-png.flaticon.com/512/3069/3069186.png', 0),
-- Q2: DOG
(2, 'Cat', 'https://cdn-icons-png.flaticon.com/512/1998/1998592.png', 0),
(2, 'Dog', 'https://cdn-icons-png.flaticon.com/512/1998/1998627.png', 1),
(2, 'Mouse', 'https://cdn-icons-png.flaticon.com/512/11879/11879957.png', 0),
-- Q3: LION
(3, 'Zebra', 'https://cdn-icons-png.flaticon.com/512/1998/1998813.png', 0),
(3, 'Lion', 'https://cdn-icons-png.flaticon.com/512/3065/3065729.png', 1),
(3, 'Monkey', 'https://cdn-icons-png.flaticon.com/512/1998/1998721.png', 0),
-- Q4: BIRD
(4, 'Fish', 'https://cdn-icons-png.flaticon.com/512/2271/2271030.png', 0),
(4, 'Bird', 'https://cdn-icons-png.flaticon.com/512/3069/3069186.png', 1),
(4, 'Dog', 'https://cdn-icons-png.flaticon.com/512/1998/1998627.png', 0),
-- Q5: DUCK
(5, 'Duck', 'https://cdn-icons-png.flaticon.com/512/1012/1012677.png', 1),
(5, 'Chicken', 'https://cdn-icons-png.flaticon.com/512/1449/1449791.png', 0),
(5, 'Pig', 'https://cdn-icons-png.flaticon.com/512/2931/2931513.png', 0);

-- STAGE 2
INSERT INTO placement_questions (id, stage, question_text, highlight_word) VALUES 
(6, 2, 'Which one is a', 'BICYCLE'),
(7, 2, 'Which one is a', 'SCHOOL BUS'),
(8, 2, 'Which one is a', 'HELICOPTER'),
(9, 2, 'Which one is a', 'TRAIN'),
(10, 2, 'Which one is a', 'TAXI');

INSERT INTO placement_options (question_id, option_text, image_url, is_correct) VALUES
-- Q6: BICYCLE
(6, 'Bicycle', 'https://cdn-icons-png.flaticon.com/512/9842/9842386.png', 1),
(6, 'Bus', 'https://cdn-icons-png.flaticon.com/512/416/416597.png', 0),
(6, 'Car', 'https://cdn-icons-png.flaticon.com/512/3097/3097180.png', 0),
-- Q7: SCHOOL BUS
(7, 'Car', 'https://cdn-icons-png.flaticon.com/512/3097/3097180.png', 0),
(7, 'Bus', 'https://cdn-icons-png.flaticon.com/512/416/416597.png', 1),
(7, 'Truck', 'https://cdn-icons-png.flaticon.com/512/713/713311.png', 0),
-- Q8: HELICOPTER
(8, 'Airplane', 'https://cdn-icons-png.flaticon.com/512/10521/10521422.png', 0),
(8, 'Helicopter', 'https://cdn-icons-png.flaticon.com/512/3097/3097187.png', 1),
(8, 'Balloon', 'https://cdn-icons-png.flaticon.com/512/5078/5078670.png', 0),
-- Q9: TRAIN
(9, 'Train', 'https://cdn-icons-png.flaticon.com/512/1974/1974098.png', 1),
(9, 'Bus', 'https://cdn-icons-png.flaticon.com/512/416/416597.png', 0),
(9, 'Ship', 'https://cdn-icons-png.flaticon.com/512/607/607995.png', 0),
-- Q10: TAXI
(10, 'Taxi', 'https://cdn-icons-png.flaticon.com/512/5900/5900437.png', 1),
(10, 'Police Car', 'https://cdn-icons-png.flaticon.com/512/4011/4011399.png', 0),
(10, 'Ambulance', 'https://cdn-icons-png.flaticon.com/512/2869/2869684.png', 0);