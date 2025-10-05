const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const { protect, authorize } = require('../middleware/auth');

// Protected routes
router.use(protect);

// Student routes
router.post('/create-payment-intent', paymentController.createPaymentIntent);
router.post('/verify-payment', paymentController.verifyPayment);
router.get('/my-payments', paymentController.getMyPayments);
router.get('/:id', paymentController.getPaymentById);

// Teacher/Admin routes
router.get('/', authorize('teacher', 'admin'), paymentController.getAllPayments);
router.get('/course/:courseId', authorize('teacher', 'admin'), paymentController.getCoursePayments);
router.get('/reports/summary', authorize('teacher', 'admin'), paymentController.getPaymentSummary);
router.post('/:id/refund', authorize('admin'), paymentController.refundPayment);

module.exports = router;
