const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middleware/auth');

// Cart is stored in session
router.get('/', requireAuth, (req, res) => {
  res.json(req.session.cart || []);
});

router.post('/add', requireAuth, (req, res) => {
  const { productId, name, price, image, quantity = 1 } = req.body;
  if (!req.session.cart) req.session.cart = [];

  const idx = req.session.cart.findIndex((i) => i.productId === productId);
  if (idx > -1) {
    req.session.cart[idx].quantity += quantity;
  } else {
    req.session.cart.push({ productId, name, price, image, quantity });
  }
  res.json(req.session.cart);
});

router.put('/update', requireAuth, (req, res) => {
  const { productId, quantity } = req.body;
  if (!req.session.cart) return res.json([]);

  if (quantity <= 0) {
    req.session.cart = req.session.cart.filter((i) => i.productId !== productId);
  } else {
    const idx = req.session.cart.findIndex((i) => i.productId === productId);
    if (idx > -1) req.session.cart[idx].quantity = quantity;
  }
  res.json(req.session.cart);
});

router.delete('/remove/:productId', requireAuth, (req, res) => {
  if (!req.session.cart) return res.json([]);
  req.session.cart = req.session.cart.filter((i) => i.productId !== req.params.productId);
  res.json(req.session.cart);
});

router.delete('/clear', requireAuth, (req, res) => {
  req.session.cart = [];
  res.json([]);
});

module.exports = router;
