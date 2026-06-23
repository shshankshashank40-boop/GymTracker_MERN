const mongoose = require("mongoose");

const ProgressSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  workout: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "WorkoutPlan",
  },
  diet: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "DietPlan",
  },
  status: {
    type: String,
    enum: ["Done", "Skipped", "Taken"], // ✅ added Taken here
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Progress", ProgressSchema);
