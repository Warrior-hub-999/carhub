const router = require('express').Router();
const c = require('../controllers/order.controller');
const { protect, restrictTo } = require('../middlewares/auth.middleware');

router.use(protect);

router.post('/',          c.createOrder);
router.get('/my',         c.getMyOrders);
router.get('/:id',        c.getOrderById);

// Admin only
router.get('/',           restrictTo('admin'), c.getAllOrders);
router.put('/:id/status', restrictTo('admin'), c.updateOrderStatus);

module.exports = router;
