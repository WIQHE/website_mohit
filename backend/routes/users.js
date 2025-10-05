const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

// All routes are protected
router.use(protect);

// Student routes
router.get('/dashboard', userController.getDashboard);
router.get('/enrolled-courses', userController.getEnrolledCourses);
router.get('/payment-history', userController.getPaymentHistory);
router.put('/profile', upload.single('avatar'), userController.updateProfile);

// Admin only routes
router.get('/', authorize('admin', 'teacher'), userController.getAllUsers);
router.get('/:id', authorize('admin', 'teacher'), userController.getUserById);
router.put('/:id/role', authorize('admin'), userController.updateUserRole);
router.delete('/:id', authorize('admin'), userController.deleteUser);

module.exports = router;
