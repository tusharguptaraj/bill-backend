const mongoose = require('mongoose');

// tumhara exact bill structure same rakha
const billSchema = new mongoose.Schema({
  bill_no:               { type: Number, required: true, unique: true },
  items:                 { type: Array, required: true },

  // Totals - tumhari calculations.py se same fields
  subtotal:              { type: Number, default: 0 },
  item_discount:         { type: Number, default: 0 },
  extra_discount_percent:{ type: Number, default: 0 },
  extra_discount_amount: { type: Number, default: 0 },
  grand_total:           { type: Number, required: true },

  // GST
  gst_enabled:           { type: Boolean, default: false },
  gst_amt:               { type: Number, default: 0 },
  cgst:                  { type: Number, default: 0 },
  sgst:                  { type: Number, default: 0 },

  // Meta
  cashier:               { type: String, required: true },
  customer_name:         { type: String, default: '' },
  customer_phone:        { type: String, default: '' },
  created_at:            { type: Date, default: Date.now }
});

module.exports = mongoose.model('Bill', billSchema);