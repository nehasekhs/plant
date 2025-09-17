const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  amount: Number,        // in paise
  currency: { type: String, default: 'INR' },
  orderId: String,       // razorpay order id
  receipt: String,
  paymentId: String,
  signature: String,
  status: { type: String, default: 'created' }, // created | paid | failed
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);
