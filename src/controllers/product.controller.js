const Product = require('../models/product.model');

// tumhara get_all_products() + get_enabled_products()
exports.getAll = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getEnabled = async (req, res) => {
  try {
    const products = await Product.find({ enabled: true });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// tumhara add_product()
exports.create = async (req, res) => {
  try {
    const { name, discount } = req.body;
    const product = await Product.create({ name, discount });
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// tumhara update_product()
exports.update = async (req, res) => {
  try {
    const { name, discount } = req.body;
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { name, discount },
      { new: true }
    );
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// tumhara toggle_product()
exports.toggle = async (req, res) => {
  try {
    const { enabled } = req.body;
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { enabled },
      { new: true }
    );
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};