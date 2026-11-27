const router = require('express').Router();
const c = require('../controllers/booking.controller');
const { protect, restrictTo } = require('../middlewares/auth.middleware');

router.use(protect);

router.post('/',            c.createBooking);
router.get('/my',           c.getMyBookings);
router.get('/:id',          c.getBookingById);
router.put('/:id/cancel',   c.cancelBooking);

// Admin only
router.get('/',             restrictTo('admin'), c.getAllBookings);
router.put('/:id/status',   restrictTo('admin'), c.updateBookingStatus);

module.exports = router;
