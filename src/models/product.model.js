const mongoose = require('mongoose');

// tumhara product structure same rakha
const productSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  discount: { type: Number, default: 0 },
  enabled:  { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);