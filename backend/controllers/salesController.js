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

  
    product.inventory -= quantitySold;

  
    const highInventoryThreshold = 100;
    const lowInventoryThreshold = 20;

    if (product.inventory > highInventoryThreshold) {
      product.price *= 0.98; // Decrease price by 2%
    } else if (product.inventory < lowInventoryThreshold) {
      product.price *= 1.05; // Increase price by 5%
    }
  
    await product.save();

    const sale = new Sales({
      product: productId,
      quantitySold: quantitySold,
      priceAtSale: product.price 
    });

    const createdSale = await sale.save();

    res.status(201).json({
      message: 'Sale recorded and price updated successfully',
      saleRecord: createdSale,
      updatedProduct: product
    });

  } catch (error) {
    res.status(500).json({ message: 'Error recording sale', error: error.message });
  }
};

module.exports = { createSale };