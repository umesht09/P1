const Product = require('../models/Product');

// ─────────────────────────────────────────
// @desc    Get all products
// @route   GET /api/products
// @access  Public
// ─────────────────────────────────────────
const getAllProducts = async (req, res) => {
  try {
    const { category, sort, limit = 20, page = 1 } = req.query;

    const filter = {};
    if (category) filter.category = category;

    const sortOption = sort === 'price_asc'
      ? { price: 1 }
      : sort === 'price_desc'
      ? { price: -1 }
      : { createdAt: -1 }; // Default: newest first

    const skip = (Number(page) - 1) * Number(limit);

    const [products, total] = await Promise.all([
      Product.find(filter).sort(sortOption).skip(skip).limit(Number(limit)),
      Product.countDocuments(filter),
    ]);

    res.json({
      products,
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ─────────────────────────────────────────
// @desc    Get single product by ID
// @route   GET /api/products/:id
// @access  Public
// ─────────────────────────────────────────
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ─────────────────────────────────────────
// @desc    Create a new product
// @route   POST /api/products
// @access  Private / Admin
// ─────────────────────────────────────────
const createProduct = async (req, res) => {
  const { name, price, image, description, stock, category } = req.body;

  if (!name || price === undefined || !image) {
    return res.status(400).json({ message: 'name, price, and image are required' });
  }

  try {
    const product = await Product.create({ name, price, image, description, stock, category });
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// ─────────────────────────────────────────
// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private / Admin
// ─────────────────────────────────────────
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// ─────────────────────────────────────────
// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private / Admin
// ─────────────────────────────────────────
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product removed successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct };
