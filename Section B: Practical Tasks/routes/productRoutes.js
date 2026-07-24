const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { verifyAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

// GET all products with populate() (Task 2)
router.get('/', async (req, res) => {
  const products = await Product.find().populate('category', 'name');
  res.json(products);
});

// POST protected route using JWT admin auth (Task 3) & Multer (Task 4)
router.post('/', verifyAdmin, upload.single('image'), async (req, res) => {
  const { name, price, category } = req.body;
  // Store resulting file path in MongoDB document (Task 4)
  const imagePath = req.file ? req.file.path : null; 
  
  const product = new Product({ name, price, category, imagePath });
  await product.save();
  res.status(201).json(product);
});

router.put('/:id', verifyAdmin, upload.single('image'), async (req, res) => {
  const updateData = { ...req.body };
  if (req.file) updateData.imagePath = req.file.path;
  
  const product = await Product.findByIdAndUpdate(req.params.id, updateData, { new: true });
  res.json(product);
});

// DELETE protected route (Task 3)
router.delete('/:id', verifyAdmin, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: 'Product deleted' });
});

module.exports = router;