const Product = require('../models/Product');
const Sales = require('../models/Sales');

const createSale = async (req, res) => {
  try {
    const { productId, quantitySold } = req.body;

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (product.inventory < quantitySold) {
      return res.status(400).json({ message: 'Not enough inventory in stock' });
    }
    // we need to remove this (if/else)logic and prepare a ML model for that
    product.inventory -= quantitySold;
    await product.save();

    const sale = new Sales({
      product: productId,
      quantitySold: quantitySold,
      priceAtSale: product.price 
    });

    const createdSale = await sale.save();

    res.status(201).json({ 
      message: 'Sale recorded successfully', 
      saleRecord: createdSale 
    });

  } catch (error) {
    res.status(500).json({ message: 'Error recording sale', error: error.message });
  }
};

module.exports = { createSale };