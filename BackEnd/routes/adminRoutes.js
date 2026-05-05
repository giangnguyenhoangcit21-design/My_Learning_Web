const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

router.post('/add-level', adminController.addLevel);
router.put('/edit-level/:id', adminController.editLevel);
router.delete('/delete-level/:id', adminController.deleteLevel);

router.post('/add-shop-item', adminController.addShopItem);
router.put('/edit-shop-item/:id', adminController.editShopItem);
router.delete('/delete-shop-item/:id', adminController.deleteShopItem);

module.exports = router;