const express = require('express');
const router = express.Router();
const levelController = require('../controllers/levelController');

router.get('/', levelController.getLevels);
router.get('/lessons/:levelId', levelController.getLevelLessons);
router.get('/:id', levelController.getLevelById);

module.exports = router;