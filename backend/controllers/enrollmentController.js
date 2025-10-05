const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');
const User = require('../models/User');
const { sendEnrollmentEmail } = require('../utils/email');

// @desc    Create enrollment
// @route   POST /api/enrollments
// @access  Private
exports.createEnrollment = async (req, res, next) => {
  try {
    const { courseId, paymentId } = req.body;

    // Check if course exists
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }

    // Check if already enrolled
    const existingEnrollment = await Enrollment.findOne({
      student: req.user.id,
      course: courseId
    });

    if (existingEnrollment) {
      return res.status(400).json({
        success: false,
        message: 'Already enrolled in this course'
      });
    }

    // Check course capacity
    if (course.enrolledStudents >= course.maxStudents) {
      return res.status(400).json({
        success: false,
        message: 'Course is full'
      });
    }

    // Create enrollment
    const enrollment = await Enrollment.create({
      student: req.user.id,
      course: courseId,
      payment: paymentId
    });

    // Update course enrolled count
    course.enrolledStudents += 1;
    await course.save();

    // Add course to user's enrolled courses
    await User.findByIdAndUpdate(req.user.id, {
      $addToSet: { enrolledCourses: courseId }
    });

    // Populate enrollment data
    await enrollment.populate('course');
    await enrollment.populate('student', 'name email');

    // Send confirmation email
    try {
      const user = await User.findById(req.user.id);
      await sendEnrollmentEmail(user, course);
    } catch (emailError) {
      console.error('Failed to send enrollment email:', emailError);
    }

    res.status(201).json({
      success: true,
      enrollment
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get my enrollments
// @route   GET /api/enrollments/my-enrollments
// @access  Private
exports.getMyEnrollments = async (req, res, next) => {
  try {
    const enrollments = await Enrollment.find({ student: req.user.id })
      .populate('course')
      .populate('payment')
      .sort('-enrollmentDate');

    res.status(200).json({
      success: true,
      count: enrollments.length,
      enrollments
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get enrollment by ID
// @route   GET /api/enrollments/:id
// @access  Private
exports.getEnrollmentById = async (req, res, next) => {
  try {
    const enrollment = await Enrollment.findById(req.params.id)
      .populate('course')
      .populate('student', 'name email phone avatar')
      .populate('payment');

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: 'Enrollment not found'
      });
    }

    // Check ownership or admin/teacher
    if (
      enrollment.student._id.toString() !== req.user.id &&
      req.user.role !== 'admin' &&
      req.user.role !== 'teacher'
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this enrollment'
      });
    }

    res.status(200).json({
      success: true,
      enrollment
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get course enrollments
// @route   GET /api/enrollments/course/:courseId
// @access  Private (Teacher/Admin)
exports.getCourseEnrollments = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.courseId);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }

    // Check if teacher owns the course or is admin
    if (
      course.teacher.toString() !== req.user.id &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view enrollments for this course'
      });
    }

    const enrollments = await Enrollment.find({ course: req.params.courseId })
      .populate('student', 'name email phone avatar')
      .populate('payment')
      .sort('-enrollmentDate');

    res.status(200).json({
      success: true,
      count: enrollments.length,
      enrollments
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update enrollment status
// @route   PUT /api/enrollments/:id/status
// @access  Private (Teacher/Admin)
exports.updateEnrollmentStatus = async (req, res, next) => {
  try {
    const { status, progress, notes } = req.body;

    const enrollment = await Enrollment.findById(req.params.id).populate('course');

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: 'Enrollment not found'
      });
    }

    // Check authorization
    if (
      enrollment.course.teacher.toString() !== req.user.id &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this enrollment'
      });
    }

    // Update fields
    if (status) enrollment.status = status;
    if (progress !== undefined) enrollment.progress = progress;
    if (notes) enrollment.notes = notes;
    
    if (status === 'completed') {
      enrollment.completionDate = Date.now();
      enrollment.progress = 100;
    }

    await enrollment.save();

    res.status(200).json({
      success: true,
      enrollment
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete enrollment
// @route   DELETE /api/enrollments/:id
// @access  Private (Admin)
exports.deleteEnrollment = async (req, res, next) => {
  try {
    const enrollment = await Enrollment.findById(req.params.id);

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: 'Enrollment not found'
      });
    }

    // Decrease course enrolled count
    await Course.findByIdAndUpdate(enrollment.course, {
      $inc: { enrolledStudents: -1 }
    });

    // Remove course from user's enrolled courses
    await User.findByIdAndUpdate(enrollment.student, {
      $pull: { enrolledCourses: enrollment.course }
    });

    await enrollment.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Enrollment deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};
