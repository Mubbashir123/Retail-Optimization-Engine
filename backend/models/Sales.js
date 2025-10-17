const mongoose = require('mongoose');

const salesSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Product', 
    required: true
  },
  quantitySold: {
    type: Number,
    required: true,
    min: 1
  },
  priceAtSale: {
    type: Number,
    required: true
  }
}, {
  timestamps: true 
});

const Sales = mongoose.model('Sales', salesSchema);

module.exports = Sales;