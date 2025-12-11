const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const orderController = require('../controllers/orderController');


router.post('/', protect, orderController.createOrder);
router.get('/my', protect, orderController.getMyOrders);
router.get('/', protect, authorize('admin'), orderController.getAllOrders);
router.post('/:id/pay', protect, orderController.mockPay);


module.exports = router;