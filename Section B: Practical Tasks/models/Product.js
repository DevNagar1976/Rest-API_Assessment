const mongoose = require('mongoose');
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  // Relational link using ref (Task 2)
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  imagePath: { type: String } // Store resulting file path (Task 4)
});
module.exports = mongoose.model('Product', productSchema);