const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const generateToken = require('../utils/generateToken');

exports.register = asyncHandler(async (req, res) => {
  const { name, email, password, phone } = req.body;

  // Manual validation
  if (!name || name.trim().length < 2)
    throw new ApiError(400, 'Name must be at least 2 characters');
  if (!email || !email.includes('@'))
    throw new ApiError(400, 'Valid email is required');
  if (!password || password.length < 8)
    throw new ApiError(400, 'Password must be at least 8 characters');

  if (await User.findOne({ email: email.toLowerCase() }))
    throw new ApiError(409, 'Email already registered');

  const user = await User.create({
    name: name.trim(),
    email: email.toLowerCase().trim(),
    password,
    phone: phone || '',
  });

  res.status(201).json({
    success: true,
    message: 'Registered successfully',
    data: {
      token: generateToken(user._id),
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    },
  });
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    throw new ApiError(400, 'Email and password are required');

  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user || !(await user.matchPassword(password)))
    throw new ApiError(401, 'Invalid email or password');

  res.json({
    success: true,
    data: {
      token: generateToken(user._id),
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    },
  });
});

exports.getMe = asyncHandler(async (req, res) =>
  res.json({ success: true, data: req.user })
);

exports.changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword)
    throw new ApiError(400, 'Both current and new password are required');

  const user = await User.findById(req.user._id).select('+password');
  if (!(await user.matchPassword(currentPassword)))
    throw new ApiError(401, 'Current password is incorrect');

  user.password = newPassword;
  await user.save();
  res.json({ success: true, message: 'Password changed successfully' });
});
