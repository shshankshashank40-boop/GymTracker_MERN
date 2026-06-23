// backend/utils/aiWorkoutGenerator.js
const { GoogleGenerativeAI } = require("@google/generative-ai");

const apiKey = process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

async function generateWorkoutPlan(user) {
  console.log(`🤖 Using Gemini 2.5 Pro to generate personalized plan for ${user.name}...`);

  // Build a dynamic, personalized prompt
  const prompt = `
You are an experienced gym coach creating a structured 7-day personalized workout plan.
User details:
- Name: ${user.name}
- Age: ${user.age || "Unknown"}
- Membership Type: ${user.membership_type || "Basic"}
- Goal: Improve overall fitness, stamina, and strength.

Generate a concise, day-by-day plan using this format:
Day 1: [3–5 short exercises separated by commas]
Day 2: ...
Day 3: ...
Day 4: ...
Day 5: ...
Day 6: ...
Day 7: ...

Guidelines:
- Keep text **short, clear, and structured** — no long paragraphs.
- Use practical exercises (e.g., squats, pushups, treadmill).
- Include one "Rest" or "Light Cardio" day.
- Avoid explanations,add emojis and write in a table-like format.
`;

  try {
    const model = genAI.getGenerativeModel({ model: "models/gemini-2.5-pro" });
    const result = await model.generateContent(prompt);
    const text = result.response.text();

    console.log("✅ Personalized AI Plan Generated Successfully!");
    return text;
  } catch (error) {
    console.error("⚠️ AI Plan Generation failed:", error.message);

    // Provide fallback structured plan
    return `
Day 1: Pushups, Squats, Plank
Day 2: Dumbbell Press, Lunges, Crunches
Day 3: Rest
Day 4: Pullups, Jump Rope, Bicycle Crunch
Day 5: Bench Press, Deadlift, Leg Press
Day 6: Cardio, Abs, Stretch
Day 7: Rest
`;
  }
}

module.exports = { generateWorkoutPlan };
