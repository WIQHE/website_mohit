const express = require('express');
const router = express.Router();
const courseController = require('../controllers/courseController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public routes
router.get('/', courseController.getAllCourses);
router.get('/search', courseController.searchCourses);
router.get('/:id', courseController.getCourseById);

// Protected routes - Teacher/Admin only
router.use(protect);
router.use(authorize('teacher', 'admin'));

router.post('/', upload.single('thumbnail'), courseController.createCourse);
router.put('/:id', upload.single('thumbnail'), courseController.updateCourse);
router.delete('/:id', courseController.deleteCourse);
router.post('/:id/materials', upload.single('material'), courseController.uploadMaterial);
router.delete('/:courseId/materials/:materialId', courseController.deleteMaterial);

module.exports = router;
