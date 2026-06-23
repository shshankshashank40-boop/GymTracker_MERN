const mongoose = require("mongoose");

const DietPlanSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  meal_time: {
    type: String,
    required: true,
  },
  food_items: {
    type: String,
    required: true,
  },
  // ✅ Make calories flexible — can be number or text like “~650 kcal”
  calories: {
    type: mongoose.Schema.Types.Mixed,
    default: 0,
  },
});

module.exports = mongoose.model("DietPlan", DietPlanSchema);
