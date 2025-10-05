const express = require('express');
const router = express.Router();
const portfolioController = require('../controllers/portfolioController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public routes
router.get('/', portfolioController.getAllPortfolioItems);
router.get('/:id', portfolioController.getPortfolioItemById);
router.get('/type/:type', portfolioController.getPortfolioByType);

// Protected routes - Teacher/Admin only
router.use(protect);
router.use(authorize('teacher', 'admin'));

router.post('/', upload.single('portfolio'), portfolioController.createPortfolioItem);
router.put('/:id', upload.single('portfolio'), portfolioController.updatePortfolioItem);
router.delete('/:id', portfolioController.deletePortfolioItem);

module.exports = router;
