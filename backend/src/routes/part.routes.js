const router = require('express').Router();
const c = require('../controllers/part.controller');
const { protect, restrictTo } = require('../middlewares/auth.middleware');
const upload = require('../middlewares/upload.middleware');

router.get('/',     c.getParts);
router.get('/:id',  c.getPartById);

// Admin only
router.post('/',    protect, restrictTo('admin'), upload.single('image'), c.createPart);
router.put('/:id',  protect, restrictTo('admin'), upload.single('image'), c.updatePart);
router.delete('/:id', protect, restrictTo('admin'), c.deletePart);

module.exports = router;
