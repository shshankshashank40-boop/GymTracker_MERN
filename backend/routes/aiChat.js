const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// 🧠 Universal Chat Endpoint
router.post("/chat", auth(), async (req, res) => {
  try {
    const { message } = req.body;
    const { role, name } = req.user; // Comes from token (auth middleware)

    if (!message) {
      return res.status(400).json({ error: "Message is required." });
    }

    // 🎯 Role-specific context
    const context =
      role === "admin"
        ? `You are a Gym Management Assistant helping admin ${name}. 
        The admin can ask about customers, payments, AI plans, and performance summaries.
        Be professional, brief, and data-focused.`
        : `You are a Personal AI Fitness Coach assisting customer ${name}. 
        They may ask about workouts, nutrition, rest, motivation, or routines.
        Be friendly, motivational, and give short actionable answers.`;

    const model = genAI.getGenerativeModel({
      model: "models/gemini-2.5-flash",
    });

    const prompt = `${context}\n\nUser: ${message}\nAI:`;

    const result = await model.generateContent(prompt);
    const reply = result.response.text();

    res.json({ reply });
  } catch (err) {
    console.error("AI Chat Error:", err);
    res.status(500).json({
      error: "AI chat failed. Please try again later.",
      details: err.message,
    });
  }
});

module.exports = router;
