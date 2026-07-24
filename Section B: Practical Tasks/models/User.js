const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  role: { type: String, default: 'admin' } // Hardcoded admin for task requirements
});
module.exports = mongoose.model('User', userSchema);