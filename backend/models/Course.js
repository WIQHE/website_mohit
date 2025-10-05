const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a course title'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please provide a course description']
  },
  shortDescription: {
    type: String,
    required: true,
    maxlength: 200
  },
  category: {
    type: String,
    required: true,
    enum: ['Vocal', 'Instrumental', 'Music Theory', 'Production', 'Other']
  },
  level: {
    type: String,
    required: true,
    enum: ['Beginner', 'Intermediate', 'Advanced', 'All Levels']
  },
  price: {
    type: Number,
    required: [true, 'Please provide a price'],
    min: 0
  },
  duration: {
    weeks: Number,
    hoursPerWeek: Number
  },
  schedule: {
    type: String,
    required: true
  },
  mode: {
    type: String,
    enum: ['Online', 'Offline', 'Hybrid'],
    required: true
  },
  thumbnail: {
    type: String,
    default: 'default-course.jpg'
  },
  images: [String],
  maxStudents: {
    type: Number,
    default: 20
  },
  enrolledStudents: {
    type: Number,
    default: 0
  },
  materials: [{
    title: String,
    description: String,
    fileUrl: String,
    fileType: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  syllabus: [{
    week: Number,
    topic: String,
    description: String
  }],
  teacher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  startDate: Date,
  endDate: Date,
  tags: [String]
}, {
  timestamps: true
});

// Index for search functionality
courseSchema.index({ title: 'text', description: 'text', category: 'text' });

module.exports = mongoose.model('Course', courseSchema);
