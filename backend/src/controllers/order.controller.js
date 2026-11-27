const Order = require('../models/Order');
const Part = require('../models/Part');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

exports.createOrder = asyncHandler(async (req, res) => {
  const { items, address, phone, note } = req.body;
  if (!items || items.length === 0) throw new ApiError(400, 'Order must have at least one item');

  let totalAmount = 0;
  const orderItems = [];

  for (const item of items) {
    const part = await Part.findById(item.part);
    if (!part) throw new ApiError(404, `Part not found: ${item.part}`);
    if (part.stock < item.quantity) throw new ApiError(400, `Insufficient stock for: ${part.name}`);

    orderItems.push({ part: part._id, quantity: item.quantity, price: part.price });
    totalAmount += part.price * item.quantity;
  }

  // deduct stock
  for (const item of orderItems) {
    await Part.findByIdAndUpdate(item.part, { $inc: { stock: -item.quantity } });
  }

  const order = await Order.create({
    user: req.user._id, items: orderItems, totalAmount, address, phone, note,
  });

  res.status(201).json({ success: true, message: 'Order placed successfully', data: order });
});

exports.getMyOrders = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const skip = (Number(page) - 1) * Number(limit);

  const [orders, total] = await Promise.all([
    Order.find({ user: req.user._id }).sort('-createdAt').skip(skip).limit(Number(limit))
      .populate('items.part', 'name image price'),
    Order.countDocuments({ user: req.user._id }),
  ]);

  res.json({
    success: true, data: orders,
    pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / limit) },
  });
});

exports.getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('items.part', 'name image price');
  if (!order) throw new ApiError(404, 'Order not found');
  if (!order.user.equals(req.user._id) && req.user.role !== 'admin')
    throw new ApiError(403, 'Not allowed');
  res.json({ success: true, data: order });
});

exports.getAllOrders = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, status } = req.query;
  const filter = status ? { status } : {};
  const skip = (Number(page) - 1) * Number(limit);

  const [orders, total] = await Promise.all([
    Order.find(filter).sort('-createdAt').skip(skip).limit(Number(limit))
      .populate('user', 'name email').populate('items.part', 'name price'),
    Order.countDocuments(filter),
  ]);

  res.json({
    success: true, data: orders,
    pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / limit) },
  });
});

exports.updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) throw new ApiError(404, 'Order not found');
  order.status = req.body.status;
  await order.save();
  res.json({ success: true, message: 'Order status updated', data: order });
});
