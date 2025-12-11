const express = require('express');
const { body, query } = require('express-validator');
const router = express.Router();
const productController = require('../controllers/productController');
const { protect, authorize } = require('../middleware/auth');

const upload = require('../middleware/upload');
// Create product (admin)
router.post('/', protect, authorize('admin'), [body('name').notEmpty(), body('price').isNumeric()], productController.createProduct);


// Get all products with pagination/filter/sort/search
router.get('/', [
query('page').optional().isInt({ min: 1 }),
query('limit').optional().isInt({ min: 1 }),
], productController.getProducts);


// Get single product
router.get('/:id', productController.getProductById);


// Update product (admin)
router.put('/:id', protect, authorize('admin'), productController.updateProduct);


// Delete product (admin)
router.delete('/:id', protect, authorize('admin'), productController.deleteProduct);


// Add review (logged in customers)
router.post('/:id/reviews', protect, authorize('customer', 'admin'), [body('rating').isInt({ min: 1, max: 5 })], productController.addReview);

router.post('/', protect, authorize('admin'), upload.array('images', 6), productController.createProduct);
module.exports = router;