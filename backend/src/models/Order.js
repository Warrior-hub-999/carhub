const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  part:     { type: mongoose.Schema.Types.ObjectId, ref: 'Part', required: true },
  quantity: { type: Number, required: true, min: 1 },
  price:    { type: Number, required: true }, // price at time of order
});

const orderSchema = new mongoose.Schema({
  user:        { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items:       [orderItemSchema],
  totalAmount: { type: Number, required: true },
  status:      { type: String,
                 enum: ['pending','confirmed','shipped','delivered','cancelled'],
                 default: 'pending' },
  address:     { type: String, trim: true, default: '' },
  phone:       { type: String, trim: true, default: '' },
  note:        { type: String, trim: true, maxlength: 500, default: '' },
}, { timestamps: true });

orderSchema.index({ user: 1, status: 1 });

module.exports = mongoose.model('Order', orderSchema);
