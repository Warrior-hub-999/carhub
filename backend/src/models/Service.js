const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name:        { type: String, required: [true, 'Service name is required'], trim: true, maxlength: 100 },
  description: { type: String, trim: true, maxlength: 1000 },
  price:       { type: Number, required: true, min: 0 },
  duration:    { type: String, trim: true, default: '' }, // e.g. "1-2 hours"
  category:    { type: String, required: true,
                 enum: ['Oil Change','Brake Service','Tyre Service','Engine Repair',
                        'AC Service','General Inspection','Battery Replacement','Other'] },
  image:       { type: String, default: '' },
  isAvailable: { type: Boolean, default: true },
  createdBy:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

serviceSchema.index({ name: 'text', description: 'text' });

module.exports = mongoose.model('Service', serviceSchema);
