const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['audio', 'video', 'testimonial', 'achievement'],
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  mediaUrl: {
    type: String,
    required: function() {
      return this.type === 'audio' || this.type === 'video';
    }
  },
  thumbnailUrl: String,
  // For testimonials
  studentName: {
    type: String,
    required: function() {
      return this.type === 'testimonial';
    }
  },
  studentAvatar: String,
  rating: {
    type: Number,
    min: 1,
    max: 5
  },
  // For achievements
  date: Date,
  organization: String,
  category: String,
  tags: [String],
  isPublished: {
    type: Boolean,
    default: true
  },
  order: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Portfolio', portfolioSchema);
