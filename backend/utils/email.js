const nodemailer = require('nodemailer');

// Create transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

// Send email
exports.sendEmail = async (options) => {
  const message = {
    from: `${process.env.EMAIL_FROM_NAME || 'Music Portfolio'} <${process.env.EMAIL_FROM || process.env.EMAIL_USER}>`,
    to: options.email,
    subject: options.subject,
    html: options.html || options.text
  };

  try {
    const info = await transporter.sendMail(message);
    console.log('Email sent:', info.messageId);
    return info;
  } catch (error) {
    console.error('Email send error:', error);
    throw error;
  }
};

// Welcome email template
exports.sendWelcomeEmail = async (user) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Welcome to Music Portfolio! 🎵</h2>
      <p>Hi ${user.name},</p>
      <p>Thank you for joining our music community. We're excited to have you on board!</p>
      <p>You can now:</p>
      <ul>
        <li>Browse our courses</li>
        <li>Enroll in classes</li>
        <li>Access your student dashboard</li>
        <li>Track your learning progress</li>
      </ul>
      <p>If you have any questions, feel free to reach out to us.</p>
      <p>Best regards,<br>The Music Portfolio Team</p>
    </div>
  `;

  await this.sendEmail({
    email: user.email,
    subject: 'Welcome to Music Portfolio!',
    html
  });
};

// Course enrollment confirmation
exports.sendEnrollmentEmail = async (user, course) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Course Enrollment Confirmed! 🎉</h2>
      <p>Hi ${user.name},</p>
      <p>You have successfully enrolled in:</p>
      <h3>${course.title}</h3>
      <p><strong>Details:</strong></p>
      <ul>
        <li>Category: ${course.category}</li>
        <li>Level: ${course.level}</li>
        <li>Schedule: ${course.schedule}</li>
        <li>Mode: ${course.mode}</li>
      </ul>
      <p>You can access course materials from your dashboard.</p>
      <p><a href="${process.env.FRONTEND_URL}/dashboard" style="background-color: #4CAF50; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">Go to Dashboard</a></p>
      <p>Best regards,<br>The Music Portfolio Team</p>
    </div>
  `;

  await this.sendEmail({
    email: user.email,
    subject: `Enrollment Confirmed: ${course.title}`,
    html
  });
};

// Payment receipt email
exports.sendPaymentReceiptEmail = async (user, payment, course) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Payment Receipt 💳</h2>
      <p>Hi ${user.name},</p>
      <p>Thank you for your payment. Here are the details:</p>
      <div style="background-color: #f5f5f5; padding: 20px; border-radius: 5px; margin: 20px 0;">
        <p><strong>Course:</strong> ${course.title}</p>
        <p><strong>Amount:</strong> ${payment.currency} ${payment.amount}</p>
        <p><strong>Transaction ID:</strong> ${payment.transactionId}</p>
        <p><strong>Payment Method:</strong> ${payment.paymentMethod}</p>
        <p><strong>Date:</strong> ${new Date(payment.paymentDate).toLocaleDateString()}</p>
      </div>
      <p>This email serves as your receipt.</p>
      <p>Best regards,<br>The Music Portfolio Team</p>
    </div>
  `;

  await this.sendEmail({
    email: user.email,
    subject: `Payment Receipt - ${course.title}`,
    html
  });
};
