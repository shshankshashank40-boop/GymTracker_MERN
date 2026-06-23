const mongoose = require('mongoose');

const ReminderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  payment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Payment',
    required: true
  },
  email: { type: String, required: true },
  sentAt: { type: Date, default: Date.now },
  message: { type: String }
});

module.exports = mongoose.model('Reminder', ReminderSchema);
