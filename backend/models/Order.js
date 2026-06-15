const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [
    {
      productId: { type: String },
      name: String,
      price: Number,
      quantity: Number,
      image: String,
    },
  ],
  total: { type: Number, required: true },
  address: { type: String, required: true },
  status: { type: String, default: 'Processing', enum: ['Processing', 'Shipped', 'Delivered'] },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);