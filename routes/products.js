const express = require('express');
const { getProducts, getProductBySlug, createProduct, getSearchSuggestions } = require('../controllers/productController');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

router.get('/suggestions', getSearchSuggestions);
router.get('/', getProducts);
router.get('/:slug', getProductBySlug);
router.post('/', protect, adminOnly, createProduct);

module.exports = router;
