const router = require('express').Router();
const c = require('../controllers/service.controller');
const { protect, restrictTo } = require('../middlewares/auth.middleware');
const upload = require('../middlewares/upload.middleware');

router.get('/',     c.getServices);
router.get('/:id',  c.getServiceById);

// Admin only
router.post('/',    protect, restrictTo('admin'), upload.single('image'), c.createService);
router.put('/:id',  protect, restrictTo('admin'), upload.single('image'), c.updateService);
router.delete('/:id', protect, restrictTo('admin'), c.deleteService);

module.exports = router;
