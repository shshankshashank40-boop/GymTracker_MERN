const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const User = require("../models/User");
const WorkoutPlan = require("../models/WorkoutPlan");
const DietPlan = require("../models/DietPlan");
const Progress = require("../models/Progress");
const { GoogleGenerativeAI } = require("@google/generative-ai");

// ✅ Gemini setup
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
  model: "models/gemini-2.5-flash",
});

/* ===========================================
   👤 CUSTOMER PROFILE (View + Update)
=========================================== */

// ✅ View Profile
router.get("/profile", auth("customer"), async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password_hash");
    if (!user) return res.status(404).json({ msg: "User not found" });
    res.json(user);
  } catch (err) {
    console.error("❌ Error fetching profile:", err);
    res.status(500).json({ msg: "Error fetching profile", error: err.message });
  }
});

// ✅ Update Profile
router.put("/profile", auth("customer"), async (req, res) => {
  try {
    const updates = req.body;
    delete updates.password_hash; // prevent password overwrite
    delete updates.email; // prevent email change from here

    const updatedUser = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
    }).select("-password_hash");

    if (!updatedUser) return res.status(404).json({ msg: "User not found" });

    console.log(`📝 ${updatedUser.name}'s profile updated successfully`);
    res.json(updatedUser);
  } catch (err) {
    console.error("❌ Error updating profile:", err);
    res.status(500).json({ msg: "Error updating profile", error: err.message });
  }
});

/* ===========================================
   🏋️ FETCH WORKOUT PLANS
=========================================== */
router.get("/workout", auth("customer"), async (req, res) => {
  try {
    const workouts = await WorkoutPlan.find({ user: req.user._id });
    if (!workouts || workouts.length === 0)
      return res.json([{ day: "No Plans Assigned", exercises: ["-"] }]);

    res.json(workouts);
  } catch (err) {
    console.error("❌ Error fetching workouts:", err);
    res.status(500).json({ msg: "Error fetching workout plan" });
  }
});

/* ===========================================
   🥗 FETCH DIET PLANS
=========================================== */
router.get("/diet", auth("customer"), async (req, res) => {
  try {
    const diets = await DietPlan.find({ user: req.user._id }).sort({ meal_time: 1 });
    if (!diets || diets.length === 0)
      return res.json([{ meal_time: "No Diet Assigned", food_items: "-", calories: "-" }]);

    res.json(diets);
  } catch (err) {
    console.error("❌ Error fetching diets:", err);
    res.status(500).json({ msg: "Error fetching diet plan" });
  }
});

/* ===========================================
   ✅ MARK WORKOUT AS DONE / SKIPPED
=========================================== */
router.post("/workout/:planId/mark", auth("customer"), async (req, res) => {
  try {
    const { planId } = req.params;
    const { status } = req.body;

    if (!planId || planId === "undefined")
      return res.status(400).json({ msg: "Invalid Workout ID" });

    const workout = await WorkoutPlan.findById(planId);
    if (!workout) return res.status(404).json({ msg: "Workout not found" });

    const progress = await Progress.create({
      user: req.user._id,
      workout: workout._id,
      status,
      date: new Date(),
    });

    console.log(`✅ ${req.user.name} marked workout as ${status}`);
    res.json({ msg: `Workout marked as ${status}`, progress });
  } catch (err) {
    console.error("❌ Error marking workout:", err);
    res.status(500).json({ msg: "Error marking workout", error: err.message });
  }
});

/* ===========================================
   ✅ MARK DIET AS TAKEN / SKIPPED
=========================================== */
router.post("/diet/:dietId/mark", auth("customer"), async (req, res) => {
  try {
    const { dietId } = req.params;
    const { status } = req.body;

    if (!dietId || dietId === "undefined")
      return res.status(400).json({ msg: "Invalid Diet ID" });

    const diet = await DietPlan.findById(dietId);
    if (!diet) return res.status(404).json({ msg: "Diet not found" });

    const progress = await Progress.create({
      user: req.user._id,
      diet: diet._id,
      status,
      date: new Date(),
    });

    console.log(`🥗 ${req.user.name} marked meal as ${status}`);
    res.json({ msg: `Meal marked as ${status}`, progress });
  } catch (err) {
    console.error("❌ Error marking diet:", err);
    res.status(500).json({ msg: "Error marking diet", error: err.message });
  }
});

/* ===========================================
   🤖 AI COMBINED WORKOUT + DIET PLAN
=========================================== */
router.post("/ai-suggest", auth("customer"), async (req, res) => {
  try {
    const user = req.user;
    console.log(`🤖 Generating AI plan for ${user.name} (${user.membership_type})...`);

    const prompt = `
You are a professional gym trainer and nutritionist.
Create a one-day personalized plan for ${user.name}, a ${user.membership_type} member.
Include two clear sections:

🏋️ WORKOUT PLAN:
- 4 to 5 exercises with sets/reps.

🥗 DIET PLAN:
- Breakfast, Lunch, Dinner with food items and calorie count.
`;

    const result = await model.generateContent([prompt]);
    const aiText = result.response.text();

    if (!aiText || !aiText.trim())
      return res.status(500).json({ msg: "AI plan generation returned empty result" });

    console.log("🧠 Gemini AI Response:\n", aiText);

    const workoutRegex = /🏋️ WORKOUT PLAN:?([\s\S]*?)(?=🥗 DIET PLAN|$)/i;
    const dietRegex = /🥗 DIET PLAN:?([\s\S]*)/i;

    const workoutMatch = aiText.match(workoutRegex);
    const dietMatch = aiText.match(dietRegex);

    const workoutPlan = workoutMatch ? workoutMatch[1].trim() : "No workout plan generated.";
    const dietPlan = dietMatch ? dietMatch[1].trim() : "No diet plan generated.";

    // Clean old plans
    await WorkoutPlan.deleteMany({ user: user._id });
    await DietPlan.deleteMany({ user: user._id });

    // Save workouts
    const workoutLines = workoutPlan.split("\n").map((l) => l.trim()).filter(Boolean);
    for (const [index, line] of workoutLines.entries()) {
      await WorkoutPlan.create({
        user: user._id,
        day: `Day ${index + 1}`,
        exercises: [line],
      });
    }

    // Save diets
    const dietLines = dietPlan.split("\n").map((l) => l.trim()).filter(Boolean);
    for (const line of dietLines) {
      const meal_time = /(Breakfast|Lunch|Dinner)/i.test(line)
        ? RegExp.$1
        : "Meal";
      const calorieMatch = line.match(/(\d+)\s*kcal/i);
      const calories = calorieMatch ? parseInt(calorieMatch[1]) : "~";

      await DietPlan.create({
        user: user._id,
        meal_time,
        food_items: line,
        calories,
      });
    }

    console.log(
      `✅ AI plan saved for ${user.name}: ${workoutLines.length} workouts + ${dietLines.length} meals`
    );

    res.json({
      msg: "✅ AI Plan Generated Successfully!",
      plan: { workout: workoutPlan, diet: dietPlan },
    });
  } catch (err) {
    console.error("💥 AI Plan Generation Failed:", err);
    res.status(500).json({
      msg: "AI plan generation failed",
      error: err.message,
    });
  }
});

/* ===========================================
   📊 FETCH CUSTOMER PROGRESS
=========================================== */
router.get("/progress", auth("customer"), async (req, res) => {
  try {
    const progress = await Progress.find({ user: req.user._id })
      .populate("workout", "day exercises")
      .populate("diet", "meal_time food_items")
      .sort({ date: -1 });

    res.json(progress || []);
  } catch (err) {
    console.error("❌ Error fetching progress:", err);
    res.status(500).json({ msg: "Error fetching progress", error: err.message });
  }
});

module.exports = router;
