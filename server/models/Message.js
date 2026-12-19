const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  content: {
    type: String,
    required: true,
    trim: true,
  },
  senderCode: {
    type: String,
    required: true,
    length: 6,
  },
  senderName: {
    type: String,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
  readBy: [{
    type: String,
    length: 6,
  }],
});

// Index for efficient queries
messageSchema.index({ timestamp: 1 });

module.exports = mongoose.model('Message', messageSchema);