const Product = require('../models/Product');
const catalogQuery = require('../utils/catalog');

// Get all products
exports.getAllProducts = async (req, res) => {
  let options;
  try {
    options = catalogQuery(req.query);
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
  const { filter, page, limit } = options;
  try {
    const rows = await Product.find(filter)
      .populate('farmerId', 'name location rating')
      .sort({ createdAt: -1, _id: -1 })
      .skip((page - 1) * limit)
      .limit(limit + 1)
      .lean();
    const products = rows.slice(0, limit);
    res.json({ success: true, count: products.length, page, hasMore: rows.length > limit, data: products });
  } catch {
    res.status(500).json({ success: false, message: 'Cannot load products right now' });
  }
};

// Get product by ID
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('farmerId', 'name location rating phone email');

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.status(200).json({
      success: true,
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Create product (farmer)
exports.createProduct = async (req, res) => {
  try {
    const { name, category, pricePerUnit, quantity, unit, description, farmerId } = req.body;

    const product = new Product({
      farmerId,
      name,
      category,
      pricePerUnit,
      quantity,
      unit,
      description
    });

    await product.save();

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update product quantity
exports.updateProductQuantity = async (req, res) => {
  try {
    const { quantity } = req.body;
    if (!Number.isFinite(quantity) || quantity < 0) {
      return res.status(400).json({ success: false, message: 'Invalid quantity' });
    }
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { quantity, inStock: quantity > 0, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

    res.status(200).json({
      success: true,
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get products by farmer
exports.getProductsByFarmer = async (req, res) => {
  try {
    const products = await Product.find({ farmerId: req.params.farmerId });

    res.status(200).json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
