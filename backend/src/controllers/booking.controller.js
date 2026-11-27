const Booking = require('../models/Booking');
const Service = require('../models/Service');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

exports.createBooking = asyncHandler(async (req, res) => {
  const { service, bookingDate, carBrand, carModel, carYear, note } = req.body;

  const svc = await Service.findById(service);
  if (!svc) throw new ApiError(404, 'Service not found');

  const booking = await Booking.create({
    user: req.user._id, service, bookingDate, carBrand, carModel, carYear, note,
  });

  res.status(201).json({ success: true, message: 'Booking created', data: booking });
});

exports.getMyBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id })
    .sort('-createdAt').populate('service', 'name category price');
  res.json({ success: true, data: bookings });
});

exports.getBookingById = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id).populate('service', 'name category price');
  if (!booking) throw new ApiError(404, 'Booking not found');
  if (!booking.user.equals(req.user._id) && req.user.role !== 'admin')
    throw new ApiError(403, 'Not allowed');
  res.json({ success: true, data: booking });
});

exports.getAllBookings = asyncHandler(async (req, res) => {
  const { status } = req.query;
  const filter = status ? { status } : {};
  const bookings = await Booking.find(filter).sort('-createdAt')
    .populate('user', 'name email').populate('service', 'name category');
  res.json({ success: true, data: bookings });
});

exports.updateBookingStatus = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);
  if (!booking) throw new ApiError(404, 'Booking not found');
  booking.status = req.body.status;
  await booking.save();
  res.json({ success: true, message: 'Booking status updated', data: booking });
});

exports.cancelBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);
  if (!booking) throw new ApiError(404, 'Booking not found');
  if (!booking.user.equals(req.user._id)) throw new ApiError(403, 'Not allowed');
  if (booking.status === 'completed') throw new ApiError(400, 'Cannot cancel a completed booking');
  booking.status = 'cancelled';
  await booking.save();
  res.json({ success: true, message: 'Booking cancelled', data: booking });
});
