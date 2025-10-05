const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const Payment = require('../models/Payment');
const Course = require('../models/Course');
const User = require('../models/User');
const { sendPaymentReceiptEmail } = require('../utils/email');

// @desc    Create payment intent (Stripe)
// @route   POST /api/payments/create-payment-intent
// @access  Private
exports.createPaymentIntent = async (req, res, next) => {
  try {
    const { courseId } = req.body;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }

    // Create Stripe payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(course.price * 100), // Convert to cents
      currency: 'inr',
      metadata: {
        courseId: course._id.toString(),
        userId: req.user.id,
        courseName: course.title
      }
    });

    res.status(200).json({
      success: true,
      clientSecret: paymentIntent.client_secret,
      amount: course.price
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Verify and record payment
// @route   POST /api/payments/verify-payment
// @access  Private
exports.verifyPayment = async (req, res, next) => {
  try {
    const { paymentIntentId, courseId } = req.body;

    // Retrieve payment intent from Stripe
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

    if (paymentIntent.status !== 'succeeded') {
      return res.status(400).json({
        success: false,
        message: 'Payment not completed'
      });
    }

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }

    // Create payment record
    const payment = await Payment.create({
      user: req.user.id,
      course: courseId,
      amount: course.price,
      currency: 'INR',
      paymentMethod: 'stripe',
      paymentStatus: 'completed',
      transactionId: paymentIntentId,
      paymentGatewayResponse: paymentIntent
    });

    // Send payment receipt email
    try {
      const user = await User.findById(req.user.id);
      await sendPaymentReceiptEmail(user, payment, course);
    } catch (emailError) {
      console.error('Failed to send payment receipt:', emailError);
    }

    res.status(201).json({
      success: true,
      payment
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get my payments
// @route   GET /api/payments/my-payments
// @access  Private
exports.getMyPayments = async (req, res, next) => {
  try {
    const payments = await Payment.find({ user: req.user.id })
      .populate('course', 'title thumbnail')
      .sort('-paymentDate');

    res.status(200).json({
      success: true,
      count: payments.length,
      payments
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get payment by ID
// @route   GET /api/payments/:id
// @access  Private
exports.getPaymentById = async (req, res, next) => {
  try {
    const payment = await Payment.findById(req.params.id)
      .populate('user', 'name email')
      .populate('course');

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: 'Payment not found'
      });
    }

    // Check ownership or admin/teacher
    if (
      payment.user._id.toString() !== req.user.id &&
      req.user.role !== 'admin' &&
      req.user.role !== 'teacher'
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this payment'
      });
    }

    res.status(200).json({
      success: true,
      payment
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all payments
// @route   GET /api/payments
// @access  Private (Admin/Teacher)
exports.getAllPayments = async (req, res, next) => {
  try {
    const { status, method, startDate, endDate } = req.query;
    
    let query = {};
    
    if (status) query.paymentStatus = status;
    if (method) query.paymentMethod = method;
    if (startDate || endDate) {
      query.paymentDate = {};
      if (startDate) query.paymentDate.$gte = new Date(startDate);
      if (endDate) query.paymentDate.$lte = new Date(endDate);
    }

    const payments = await Payment.find(query)
      .populate('user', 'name email')
      .populate('course', 'title')
      .sort('-paymentDate');

    res.status(200).json({
      success: true,
      count: payments.length,
      payments
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get payments for a specific course
// @route   GET /api/payments/course/:courseId
// @access  Private (Admin/Teacher)
exports.getCoursePayments = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.courseId);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }

    // Check authorization
    if (
      course.teacher.toString() !== req.user.id &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    const payments = await Payment.find({ course: req.params.courseId })
      .populate('user', 'name email')
      .sort('-paymentDate');

    const totalRevenue = payments
      .filter(p => p.paymentStatus === 'completed')
      .reduce((sum, p) => sum + p.amount, 0);

    res.status(200).json({
      success: true,
      count: payments.length,
      totalRevenue,
      payments
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get payment summary/reports
// @route   GET /api/payments/reports/summary
// @access  Private (Admin/Teacher)
exports.getPaymentSummary = async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query;
    
    let dateQuery = {};
    if (startDate || endDate) {
      dateQuery.paymentDate = {};
      if (startDate) dateQuery.paymentDate.$gte = new Date(startDate);
      if (endDate) dateQuery.paymentDate.$lte = new Date(endDate);
    }

    const payments = await Payment.find(dateQuery);

    const summary = {
      totalPayments: payments.length,
      completedPayments: payments.filter(p => p.paymentStatus === 'completed').length,
      pendingPayments: payments.filter(p => p.paymentStatus === 'pending').length,
      failedPayments: payments.filter(p => p.paymentStatus === 'failed').length,
      totalRevenue: payments
        .filter(p => p.paymentStatus === 'completed')
        .reduce((sum, p) => sum + p.amount, 0),
      refundedAmount: payments
        .filter(p => p.paymentStatus === 'refunded')
        .reduce((sum, p) => sum + (p.refundAmount || p.amount), 0)
    };

    res.status(200).json({
      success: true,
      summary,
      dateRange: { startDate, endDate }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Refund payment
// @route   POST /api/payments/:id/refund
// @access  Private (Admin)
exports.refundPayment = async (req, res, next) => {
  try {
    const { amount, reason } = req.body;

    const payment = await Payment.findById(req.params.id);

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: 'Payment not found'
      });
    }

    if (payment.paymentStatus !== 'completed') {
      return res.status(400).json({
        success: false,
        message: 'Only completed payments can be refunded'
      });
    }

    // Process refund through Stripe
    if (payment.paymentMethod === 'stripe') {
      const refund = await stripe.refunds.create({
        payment_intent: payment.transactionId,
        amount: amount ? Math.round(amount * 100) : undefined
      });

      payment.paymentStatus = 'refunded';
      payment.refundAmount = amount || payment.amount;
      payment.refundDate = Date.now();
      payment.refundReason = reason;
      
      await payment.save();
    }

    res.status(200).json({
      success: true,
      message: 'Payment refunded successfully',
      payment
    });
  } catch (error) {
    next(error);
  }
};
