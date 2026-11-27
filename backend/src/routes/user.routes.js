const router = require('express').Router();
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const { protect, restrictTo } = require('../middlewares/auth.middleware');
const upload = require('../middlewares/upload.middleware');

// Get all users - admin only
router.get('/', protect, restrictTo('admin'), asyncHandler(async (req, res) => {
  const users = await User.find().sort('-createdAt');
  res.json({ success: true, data: users });
}));

// Update own profile
router.put('/profile', protect, upload.single('avatar'), asyncHandler(async (req, res) => {
  const allowed = ['name', 'phone'];
  const user = await User.findById(req.user._id);
  allowed.forEach(k => { if (req.body[k] !== undefined) user[k] = req.body[k]; });
  if (req.file) user.avatar = `/uploads/${req.file.filename}`;
  await user.save();
  res.json({ success: true, message: 'Profile updated', data: user });
}));

// Deactivate user - admin only
router.put('/:id/deactivate', protect, restrictTo('admin'), asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });
  user.isActive = false;
  await user.save();
  res.json({ success: true, message: 'User deactivated' });
}));

module.exports = router;
