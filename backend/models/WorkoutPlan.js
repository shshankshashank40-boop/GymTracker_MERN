const mongoose = require('mongoose');

const workoutPlanSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  day: { type: String, required: true },
  exercises: { type: [String], required: true }, // ✅ Array of strings
});

module.exports = mongoose.model('WorkoutPlan', workoutPlanSchema);
