const Product = require('../models/Product');

const createProduct = async (req, res) => {
  try {
    const { name, description, price, inventory } = req.body;

    const product = new Product({
      name,
      description,
      price,
      inventory
    });

    const createdProduct = await product.save();

    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(500).json({ message: 'Error creating product', error: error.message });
  }
};

const getProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching products', error: error.message });
  }
};

module.exports = { createProduct, getProducts };