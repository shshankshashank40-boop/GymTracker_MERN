const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const fs = require("fs");
const path = require("path");
const fileUpload = require("express-fileupload");
const auth = require("../middleware/auth");
const User = require("../models/User");
const Payment = require("../models/Payment");
const WorkoutPlan = require("../models/WorkoutPlan");
const DietPlan = require("../models/DietPlan");
const Reminder = require("../models/Reminder");
const nodemailer = require("nodemailer");
const { generateWorkoutPlan } = require("../utils/aiWorkoutGenerator");

// Enable image uploads
router.use(fileUpload());

// ================================
// 👥 FETCH ALL CUSTOMERS
// ================================
router.get("/customers", auth("admin"), async (req, res) => {
  try {
    const customers = await User.find({ role: "customer" }).select("-password_hash");
    res.json(customers);
  } catch (err) {
    console.error("❌ Error fetching customers:", err);
    res.status(500).json({ msg: "Error fetching customers", error: err.message });
  }
});

// ================================
// 💸 ADD NEW PAYMENT
// ================================
router.post("/payments", auth("admin"), async (req, res) => {
  try {
    const { userId, amount, month, status, due_date } = req.body;
    if (!userId || !amount || !month)
      return res.status(400).json({ msg: "Missing required fields" });

    const p = await Payment.create({
      user: userId,
      amount,
      month,
      status: status || "unpaid",
      due_date,
    });

    res.json({ msg: "Payment added successfully", payment: p });
  } catch (err) {
    console.error("❌ Error adding payment:", err);
    res.status(500).json({ msg: "Error adding payment", error: err.message });
  }
});

// ================================
// 💸 GET ALL PAYMENTS
// ================================
router.get("/payments", auth("admin"), async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate("user", "name email membership_type")
      .sort({ createdAt: -1 });
    res.json(payments);
  } catch (err) {
    console.error("❌ Error fetching payments:", err);
    res.status(500).json({ msg: "Error fetching payments", error: err.message });
  }
});

// ================================
// 💸 GET PAYMENTS DUE SOON
// ================================
router.get("/payments/due-soon", auth("admin"), async (req, res) => {
  try {
    const today = new Date();
    const nextWeek = new Date();
    nextWeek.setDate(today.getDate() + 7);

    const dueSoon = await Payment.find({
      due_date: { $gte: today, $lte: nextWeek },
      status: "unpaid",
    }).populate("user", "name email membership_type");

    res.json(dueSoon);
  } catch (err) {
    console.error("❌ Error fetching due payments:", err);
    res.status(500).json({ msg: "Error fetching due soon payments", error: err.message });
  }
});

// ================================
// 🏋️ ASSIGN OR UPDATE WORKOUT PLAN
// ================================
router.put("/workout/:userId", auth("admin"), async (req, res) => {
  try {
    const { userId } = req.params;
    const { day, exercises } = req.body;

    const updatedPlan = await WorkoutPlan.findOneAndUpdate(
      { user: userId, day },
      { user: userId, day, exercises },
      { upsert: true, new: true }
    );

    res.json(updatedPlan);
  } catch (err) {
    console.error("❌ Error updating workout plan:", err);
    res.status(500).json({ msg: "Error updating workout plan", error: err.message });
  }
});

// ================================
// 🥗 ASSIGN OR UPDATE DIET PLAN
// ================================
router.post("/assign-diet/:userId", auth("admin"), async (req, res) => {
  try {
    const { userId } = req.params;
    const { meal_time, food_items, calories } = req.body;

    const diet = await DietPlan.findOneAndUpdate(
      { user: userId, meal_time },
      { user: userId, meal_time, food_items, calories },
      { upsert: true, new: true }
    );

    res.json({ msg: "Diet plan assigned successfully!", diet });
  } catch (err) {
    console.error("❌ Error assigning diet plan:", err);
    res.status(500).json({ msg: "Failed to assign diet plan", error: err.message });
  }
});

// ================================
// 🧠 GENERATE AI WORKOUT + DIET PLAN
// ================================
router.post("/generate-ai-plan/:userId", auth("admin"), async (req, res) => {
  try {
    const userId = req.params.userId;
    const user = await User.findById(userId);

    if (!user) return res.status(404).json({ msg: "❌ User not found" });

    console.log(`🤖 Generating plan for ${user.name} (${user.membership_type})...`);

    // ✅ BASIC MEMBERSHIP — assign default plan (no AI)
    if (user.membership_type === "Basic") {
      await Promise.all([
        WorkoutPlan.deleteMany({ user: userId }),
        DietPlan.deleteMany({ user: userId }),
      ]);

      const basicWorkouts = [
        { user: userId, day: "Day 1", exercises: ["Push-ups", "Squats", "Crunches"] },
        { user: userId, day: "Day 2", exercises: ["Lunges", "Plank", "Jumping Jacks"] },
      ];
      const basicDiets = [
        { user: userId, meal_time: "Breakfast", food_items: "Oats, Banana, Milk", calories: 350 },
        { user: userId, meal_time: "Lunch", food_items: "Brown rice, Chicken, Salad", calories: 600 },
        { user: userId, meal_time: "Dinner", food_items: "Soup, Grilled veggies, Paneer", calories: 400 },
      ];

      await WorkoutPlan.insertMany(basicWorkouts);
      await DietPlan.insertMany(basicDiets);

      return res.json({
        msg: `✅ Default plan assigned successfully for ${user.name}`,
        workouts: basicWorkouts,
        diets: basicDiets,
      });
    }

    // 🧠 PREMIUM MEMBERSHIP — AI generated plan
    const planText = await generateWorkoutPlan(user);
    if (!planText || !planText.trim()) throw new Error("Empty AI plan returned");

    const planLines = planText.split("\n").filter((line) => line.trim());
    await WorkoutPlan.deleteMany({ user: userId });
    const savedWorkouts = [];

    for (const line of planLines) {
      const [day, exercises] = line.split(":");
      if (!day || !exercises) continue;
      const workout = await WorkoutPlan.create({
        user: userId,
        day: day.trim(),
        exercises: exercises.split(",").map((e) => e.trim()),
      });
      savedWorkouts.push(workout);
    }

    await DietPlan.deleteMany({ user: userId });
    const aiDiets = [
      { user: userId, meal_time: "Breakfast", food_items: "Oats with milk, banana, almonds", calories: 400 },
      { user: userId, meal_time: "Lunch", food_items: "Grilled chicken, salad, brown rice", calories: 650 },
      { user: userId, meal_time: "Dinner", food_items: "Soup, tofu, steamed veggies", calories: 500 },
    ];
    await DietPlan.insertMany(aiDiets);

    res.json({
      msg: `✅ AI plan generated successfully for ${user.name}`,
      workouts: savedWorkouts,
      diets: aiDiets,
    });
  } catch (err) {
    console.error("💥 AI Plan Error:", err);
    res.status(500).json({ msg: "Failed to generate AI plan", error: err.message });
  }
});

// ================================
// 💌 SEND PAYMENT REMINDER EMAIL
// ================================
router.post("/payments/:paymentId/remind", auth("admin"), async (req, res) => {
  try {
    const { paymentId } = req.params;
    const payment = await Payment.findById(paymentId).populate("user");
    if (!payment || !payment.user)
      return res.status(404).json({ msg: "Payment or user not found" });

    const { email, name } = payment.user;
    const dueDate = payment.due_date ? new Date(payment.due_date).toLocaleDateString() : "Unknown";
    const amount = payment.amount || "N/A";

    let transporter;
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      transporter = nodemailer.createTransport({
        service: "gmail",
        auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
      });
    } else {
      const testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false,
        auth: { user: testAccount.user, pass: testAccount.pass },
      });
    }

    const mailOptions = {
      from: `"Gym Tracker" <${process.env.EMAIL_USER || "no-reply@gymtracker.com"}>`,
      to: email,
      subject: "🏋️ Gym Membership Payment Reminder",
      html: `
        <div style="font-family: Arial; line-height: 1.6;">
          <h2>Hi ${name},</h2>
          <p>This is a reminder that your gym membership payment of 
             <b>₹${amount}</b> is due on <b>${dueDate}</b>.</p>
          <p>Please complete your payment to continue enjoying our facilities 💪</p>
          <hr/>
          <small>This is an automated message from Gym Tracker.</small>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    await Reminder.create({
      user: payment.user._id,
      payment: payment._id,
      email,
      message: `Reminder email sent for ₹${amount} due on ${dueDate}`,
    });

    res.json({ msg: `Reminder email sent successfully to ${email}` });
  } catch (err) {
    console.error("💥 Error sending reminder:", err.message);
    res.status(500).json({ msg: "Failed to send reminder", error: err.message });
  }
});

// ================================
// 👤 ADMIN PROFILE (GET + UPDATE)
// ================================
router.get("/profile", auth("admin"), async (req, res) => {
  try {
    const admin = await User.findById(req.user._id).select("-password_hash");
    if (!admin) return res.status(404).json({ msg: "Admin not found" });

    res.json({
      name: admin.name,
      email: admin.email,
      profilePic: admin.profilePic || "",
    });
  } catch (err) {
    console.error("❌ Error fetching admin profile:", err);
    res.status(500).json({ msg: "Error fetching admin profile", error: err.message });
  }
});

router.put("/profile", auth("admin"), async (req, res) => {
  try {
    const admin = await User.findById(req.user._id);
    if (!admin) return res.status(404).json({ msg: "Admin not found" });

    const updates = {};
    const { name, email, password } = req.body;
    if (name) updates.name = name;
    if (email) updates.email = email;
    if (password && password.trim()) {
      const salt = await bcrypt.genSalt(10);
      updates.password_hash = await bcrypt.hash(password, salt);
    }
    if (req.body.contactnumber) updates.contactnumber = req.body.contactnumber;
    // 📸 Handle profile pic upload
    if (req.files && req.files.profilePic) {
      const uploadDir = path.join(__dirname, "../uploads");
      if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

      const pic = req.files.profilePic;
      const fileName = `${Date.now()}_${pic.name}`;
      const filePath = path.join(uploadDir, fileName);
      await pic.mv(filePath);

      updates.profilePic = `/uploads/${fileName}`;
    }

    const updatedAdmin = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      select: "-password_hash",
    });

    res.json({
      msg: "✅ Profile updated successfully!",
      name: updatedAdmin.name,
      email: updatedAdmin.email,
      profilePic: updatedAdmin.profilePic || "",
    });
  } catch (err) {
    console.error("❌ Error updating admin profile:", err);
    res.status(500).json({ msg: "Error updating admin profile", error: err.message });
  }
});

// ================================
// 🗑️ DELETE CUSTOMER
// ================================
router.delete("/customers/:id", auth("admin"), async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByIdAndDelete(id);
    if (!user) return res.status(404).json({ msg: "User not found" });
    res.json({ msg: "Customer deleted successfully" });
  } catch (err) {
    console.error("❌ Error deleting customer:", err);
    res.status(500).json({ msg: "Error deleting customer", error: err.message });
  }
});

module.exports = router;
