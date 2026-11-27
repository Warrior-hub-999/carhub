const Part = require('../models/Part');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

exports.getParts = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, search, category, carBrand, sort = '-createdAt' } = req.query;

  const filter = { isAvailable: true };
  if (category) filter.category = category;
  if (carBrand) filter.carBrand = new RegExp(carBrand, 'i');
  if (search) filter.$text = { $search: search };

  const skip = (Number(page) - 1) * Number(limit);
  const [parts, total] = await Promise.all([
    Part.find(filter).sort(sort).skip(skip).limit(Number(limit)),
    Part.countDocuments(filter),
  ]);

  res.json({
    success: true,
    data: parts,
    pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / limit) },
  });
});

exports.getPartById = asyncHandler(async (req, res) => {
  const part = await Part.findById(req.params.id);
  if (!part) throw new ApiError(404, 'Part not found');
  res.json({ success: true, data: part });
});

exports.createPart = asyncHandler(async (req, res) => {
  const data = { ...req.body, createdBy: req.user._id };
  if (req.file) data.image = `/uploads/${req.file.filename}`;
  const part = await Part.create(data);
  res.status(201).json({ success: true, message: 'Part created', data: part });
});

exports.updatePart = asyncHandler(async (req, res) => {
  const part = await Part.findById(req.params.id);
  if (!part) throw new ApiError(404, 'Part not found');

  const allowed = ['name','description','price','stock','category','brand','carBrand','carModel','isAvailable'];
  allowed.forEach(k => { if (req.body[k] !== undefined) part[k] = req.body[k]; });
  if (req.file) part.image = `/uploads/${req.file.filename}`;

  await part.save();
  res.json({ success: true, message: 'Part updated', data: part });
});

exports.deletePart = asyncHandler(async (req, res) => {
  const part = await Part.findById(req.params.id);
  if (!part) throw new ApiError(404, 'Part not found');
  await part.deleteOne();
  res.json({ success: true, message: 'Part deleted' });
});
