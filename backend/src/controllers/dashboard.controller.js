const Order = require('../models/Order');
const Booking = require('../models/Booking');
const Part = require('../models/Part');
const Service = require('../models/Service');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');

exports.getAdminStats = asyncHandler(async (req, res) => {
  const [totalUsers, totalParts, totalServices, totalOrders, totalBookings,
         ordersByStatus, bookingsByStatus] = await Promise.all([
    User.countDocuments(),
    Part.countDocuments(),
    Service.countDocuments(),
    Order.countDocuments(),
    Booking.countDocuments(),
    Order.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    Booking.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
  ]);

  res.json({
    success: true,
    data: { totalUsers, totalParts, totalServices, totalOrders, totalBookings,
            ordersByStatus, bookingsByStatus },
  });
});

exports.getUserStats = asyncHandler(async (req, res) => {
  const [myOrders, myBookings] = await Promise.all([
    Order.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]),
    Booking.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]),
  ]);

  res.json({ success: true, data: { myOrders, myBookings } });
});
