const express = require('express');
const router = express.Router();
const Category = require('../models/Category');
const { verifyAdmin } = require('../middleware/auth');

// Standard HTTP methods (Task 1)
router.get('/', async (req, res) => {
  const categories = await Category.find();
  res.json(categories);
});

router.post('/', verifyAdmin, async (req, res) => {
  const category = new Category(req.body);
  await category.save();
  res.status(201).json(category);
});

router.put('/:id', verifyAdmin, async (req, res) => {
  const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(category);
});

router.delete('/:id', verifyAdmin, async (req, res) => {
  await Category.findByIdAndDelete(req.params.id);
  res.json({ message: 'Category deleted' });
});

module.exports = router;