const router = require('express').Router();

router.use('/auth',     require('./auth.routes'));
router.use('/parts',    require('./part.routes'));
router.use('/services', require('./service.routes'));
router.use('/orders',   require('./order.routes'));
router.use('/bookings', require('./booking.routes'));
router.use('/dashboard',require('./dashboard.routes'));
router.use('/users',    require('./user.routes'));

module.exports = router;
