const express = require('express');
const router = express.Router();
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// ─── Public Routes ────────────────────────────────────────────────────────────
// GET  /api/products          → paginated list (supports ?category=&sort=&page=&limit=)
// GET  /api/products/:id      → single product
router.get('/',    getAllProducts);
router.get('/:id', getProductById);

// ─── Admin-Only Routes ────────────────────────────────────────────────────────
// POST   /api/products        → create product
// PUT    /api/products/:id    → update product
// DELETE /api/products/:id    → delete product
router.post('/',    protect, adminOnly, createProduct);
router.put('/:id',  protect, adminOnly, updateProduct);
router.delete('/:id', protect, adminOnly, deleteProduct);

module.exports = router;
