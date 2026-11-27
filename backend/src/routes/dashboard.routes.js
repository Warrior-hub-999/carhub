const router = require('express').Router();
const { getAdminStats, getUserStats } = require('../controllers/dashboard.controller');
const { protect, restrictTo } = require('../middlewares/auth.middleware');

router.get('/admin', protect, restrictTo('admin'), getAdminStats);
router.get('/me',    protect, getUserStats);

module.exports = router;
