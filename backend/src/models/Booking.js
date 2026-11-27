const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user:        { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  service:     { type: mongoose.Schema.Types.ObjectId, ref: 'Service', required: true },
  bookingDate: { type: Date, required: true },
  status:      { type: String,
                 enum: ['pending','confirmed','completed','cancelled'],
                 default: 'pending' },
  carBrand:    { type: String, trim: true, default: '' },
  carModel:    { type: String, trim: true, default: '' },
  carYear:     { type: String, trim: true, default: '' },
  note:        { type: String, trim: true, maxlength: 500, default: '' },
}, { timestamps: true });

bookingSchema.index({ user: 1, status: 1 });

module.exports = mongoose.model('Booking', bookingSchema);
