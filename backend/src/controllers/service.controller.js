const Service = require('../models/Service');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

exports.getServices = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, search, category, sort = '-createdAt' } = req.query;

  const filter = { isAvailable: true };
  if (category) filter.category = category;
  if (search) filter.$text = { $search: search };

  const skip = (Number(page) - 1) * Number(limit);
  const [services, total] = await Promise.all([
    Service.find(filter).sort(sort).skip(skip).limit(Number(limit)),
    Service.countDocuments(filter),
  ]);

  res.json({
    success: true,
    data: services,
    pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / limit) },
  });
});

exports.getServiceById = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (!service) throw new ApiError(404, 'Service not found');
  res.json({ success: true, data: service });
});

exports.createService = asyncHandler(async (req, res) => {
  const data = { ...req.body, createdBy: req.user._id };
  if (req.file) data.image = `/uploads/${req.file.filename}`;
  const service = await Service.create(data);
  res.status(201).json({ success: true, message: 'Service created', data: service });
});

exports.updateService = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (!service) throw new ApiError(404, 'Service not found');

  const allowed = ['name','description','price','duration','category','isAvailable'];
  allowed.forEach(k => { if (req.body[k] !== undefined) service[k] = req.body[k]; });
  if (req.file) service.image = `/uploads/${req.file.filename}`;

  await service.save();
  res.json({ success: true, message: 'Service updated', data: service });
});

exports.deleteService = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (!service) throw new ApiError(404, 'Service not found');
  await service.deleteOne();
  res.json({ success: true, message: 'Service deleted' });
});
