const mongoose = require('mongoose');

const partSchema = new mongoose.Schema({
  name:        { type: String, required: [true, 'Part name is required'], trim: true, maxlength: 100 },
  description: { type: String, trim: true, maxlength: 1000 },
  price:       { type: Number, required: true, min: 0 },
  stock:       { type: Number, required: true, min: 0, default: 0 },
  category:    { type: String, required: true,
                 enum: ['Engine','Brakes','Suspension','Electrical','Body',
                        'Transmission','Exhaust','Cooling','Tyres & Wheels','Other'] },
  brand:       { type: String, trim: true, default: '' },
  carBrand:    { type: String, trim: true, default: '' },  // e.g. Toyota, Honda
  carModel:    { type: String, trim: true, default: '' },  // e.g. Corolla, Civic
  image:       { type: String, default: '' },
  isAvailable: { type: Boolean, default: true },
  createdBy:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

partSchema.index({ name: 'text', description: 'text', brand: 'text', carBrand: 'text' });
partSchema.index({ category: 1, isAvailable: 1 });

module.exports = mongoose.model('Part', partSchema);
