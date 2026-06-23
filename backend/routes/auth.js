const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const generateWorkoutPlan = require("../utils/aiWorkoutGenerator");
const WorkoutPlan = require("../models/WorkoutPlan");

console.log("🔍 GEMINI_API_KEY Loaded:", !!process.env.GEMINI_API_KEY);

/* ===========================
   🧱 AUTO CREATE DEFAULT ADMIN
=========================== */
(async () => {
  try {
    const adminExists = await User.findOne({ email: "admin@gym.com" });
    if (!adminExists) {
      const salt = await bcrypt.genSalt(10);
      const hash = await bcrypt.hash("admin123", salt);

      await User.create({
        name: "Admin",
        email: "admin@gym.com",
        password_hash: hash,
        role: "admin",
      });
      console.log("✅ Default Admin Created: admin@gym.com / admin123");
    } else {
      console.log("✅ Admin already exists");
    }
  } catch (err) {
    console.error("⚠️ Error creating default admin:", err.message);
  }
})();

/* ===========================
   🔐 REGISTER (Customer or Admin)
=========================== */
router.post("/register", async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      phone,
      gender,
      age,
      height,
      weight,
      membership_type,
      fitness_goal,
      role = "customer",
    } = req.body;

    // Validate
    if (!name || !email || !password)
      return res.status(400).json({ msg: "Please fill all required fields" });

    const existing = await User.findOne({ email });
    if (existing)
      return res.status(400).json({ msg: "Email already exists. Try logging in." });

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({
      name,
      email,
      password_hash,
      phone,
      gender,
      age,
      height,
      weight,
      membership_type: membership_type || "Basic",
      fitness_goal: fitness_goal || "General Fitness",
      role,
    });

    // Create JWT token
    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        name: user.name,
        role: user.role,
        membership_type: user.membership_type,
      },
      process.env.JWT_SECRET || "change_this_to_a_secret",
      { expiresIn: "7d" }
    );

    /* ===========================
       🧠 AUTO-GENERATE AI WORKOUT PLAN (optional)
    =========================== */
    if (role === "customer" && process.env.GEMINI_API_KEY) {
      try {
        console.log(`🤖 Generating AI workout plan for ${user.name}...`);
        const aiPlan = await generateWorkoutPlan(user);

        if (aiPlan && typeof aiPlan === "object") {
          for (const [day, exercises] of Object.entries(aiPlan)) {
            await WorkoutPlan.create({
              user: user._id,
              day,
              exercises: Array.isArray(exercises)
                ? exercises
                : exercises.split(",").map((e) => e.trim()),
            });
          }
          console.log(`✅ AI Workout Plan created for ${user.name}`);
        }
      } catch (err) {
        console.error("⚠️ AI Plan Generation failed:", err.message);
      }
    }

    res.status(201).json({
      msg: "✅ Registration successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        gender: user.gender,
        age: user.age,
        height: user.height,
        weight: user.weight,
        membership_type: user.membership_type,
        fitness_goal: user.fitness_goal,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("❌ Register Error:", err);
    res.status(500).json({
      msg: "Server error during registration",
      error: err.message,
    });
  }
});

/* ===========================
   🔑 LOGIN USER
=========================== */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ msg: "Invalid credentials (user not found)" });

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch)
      return res.status(400).json({ msg: "Invalid credentials (wrong password)" });

    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        name: user.name,
        role: user.role,
        membership_type: user.membership_type,
      },
      process.env.JWT_SECRET || "change_this_to_a_secret",
      { expiresIn: "7d" }
    );

    console.log(`🔓 ${user.name} logged in as ${user.role}`);

    res.json({
      msg: "✅ Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        gender: user.gender,
        age: user.age,
        height: user.height,
        weight: user.weight,
        membership_type: user.membership_type,
        fitness_goal: user.fitness_goal,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("❌ Login Error:", err);
    res.status(500).json({ msg: "Server error during login", error: err.message });
  }
});

module.exports = router;
