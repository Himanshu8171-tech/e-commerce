const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Middleware to check if logged in and is admin
function isAdmin(req, res, next) {
  if (!req.session.userId) return res.status(401).json({ message: 'Not logged in' });
  if (!req.session.isAdmin) return res.status(403).json({ message: 'Not admin' });
  next();
}


router.get('/', async (req, res) => {
  try {
    const { search, category, newLaunch } = req.query;
    let filter = {};

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }
    if (category) filter.category = category;
    if (newLaunch === 'true') filter.isNewLaunch = true;

    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET new launches only
router.get('/new-launches', async (req, res) => {
  try {
    const products = await Product.find({ isNewLaunch: true }).sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET single product by ID
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// ─────────────────────────────────────────
// ADMIN ROUTES (only admin can use)
// ─────────────────────────────────────────

// POST add new product (admin only)
router.post('/', isAdmin, async (req, res) => {
  try {
    const {
      name, description, price, originalPrice,
      category, brand, imageUrl, stock, isNewLaunch, isFeatured
    } = req.body;

    const product = new Product({
      name, description, price, originalPrice,
      category, brand, imageUrl, stock,
      isNewLaunch: isNewLaunch || false,
      isFeatured: isFeatured || false,
    });

    await product.save();
    res.status(201).json({ message: 'Product added successfully', product });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// PUT update product (admin only)
router.put('/:id', isAdmin, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product updated', product });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE product (admin only)
router.delete('/:id', isAdmin, async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
