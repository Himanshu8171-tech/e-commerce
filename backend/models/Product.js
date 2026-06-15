const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  originalPrice: {
    type: Number, // for showing discount
  },
  category: {
    type: String,
    required: true,
    enum: ['Fan', 'AC', 'Washing Machine', 'Refrigerator', 'TV', 'Microwave', 'Water Heater', 'Other'],
  },
  brand: {
    type: String,
    required: true,
  },
  imageUrl: {
    type: String,
    required: true, // admin pastes image URL
  },
  stock: {
    type: Number,
    required: true,
    default: 0,
  },
  isNewLaunch: {
    type: Boolean,
    default: false, // admin can mark as NEW LAUNCH
  },
  isFeatured: {
    type: Boolean,
    default: false,
  },
  rating: {
    type: Number,
    default: 0,
  },
  numReviews: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
