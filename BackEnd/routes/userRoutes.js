const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.get('/placement-test', userController.getPlacementTest);
router.get('/leaderboard', userController.getLeaderboard);
router.get('/:id', userController.getUser);
router.post('/progress', userController.updateProgress);
router.get('/level-records/:userId', userController.getLevelRecords);

module.exports = router;