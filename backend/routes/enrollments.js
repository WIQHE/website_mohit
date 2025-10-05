const express = require('express');
const router = express.Router();
const enrollmentController = require('../controllers/enrollmentController');
const { protect, authorize } = require('../middleware/auth');

// Protected routes
router.use(protect);

// Student routes
router.post('/', enrollmentController.createEnrollment);
router.get('/my-enrollments', enrollmentController.getMyEnrollments);
router.get('/:id', enrollmentController.getEnrollmentById);

// Teacher/Admin routes
router.get('/course/:courseId', authorize('teacher', 'admin'), enrollmentController.getCourseEnrollments);
router.put('/:id/status', authorize('teacher', 'admin'), enrollmentController.updateEnrollmentStatus);
router.delete('/:id', authorize('admin'), enrollmentController.deleteEnrollment);

module.exports = router;
