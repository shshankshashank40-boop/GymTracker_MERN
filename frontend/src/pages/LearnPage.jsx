import React from "react";
import { motion } from "framer-motion";

const LearnPage = () => {
  const learnTopics = [
    {
      title: "🏋️ Smart Workouts",
      desc: "Our AI analyzes your fitness level, history, and goals to create optimized workouts that adapt to your progress over time.",
      color: "linear-gradient(135deg, #2563eb, #7c3aed)",
    },
    {
      title: "🥗 Intelligent Nutrition",
      desc: "AI recommends meal plans tailored to your goals — whether it’s fat loss, muscle gain, or maintaining balance. Get real-time diet adjustments based on your logged progress.",
      color: "linear-gradient(135deg, #16a34a, #22d3ee)",
    },
    {
      title: "📈 Progress Tracking",
      desc: "Visualize your performance improvements with interactive charts. Our AI highlights strengths, weaknesses, and suggests personalized challenges.",
      color: "linear-gradient(135deg, #f59e0b, #ef4444)",
    },
    {
      title: "🤖 Personalized Coaching",
      desc: "Chat with your AI Coach anytime. Get instant feedback on form, rest, nutrition, or motivation to stay consistent.",
      color: "linear-gradient(135deg, #8b5cf6, #3b82f6)",
    },
  ];

  return (
    <div
      style={{
        background: "linear-gradient(180deg, #0b1220, #111827)",
        minHeight: "100vh",
        color: "white",
        padding: "60px 20px",
        textAlign: "center",
      }}
    >
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ marginBottom: "50px" }}
      >
        <h1 style={{ fontSize: "2.8rem", fontWeight: "700", color: "#60a5fa" }}>
          💡 Learn with AI
        </h1>
        <p style={{ color: "#d1d5db", fontSize: "1.1rem", marginTop: "10px" }}>
          Discover how artificial intelligence can revolutionize your fitness
          journey through data, insights, and personalized guidance.
        </p>
      </motion.div>

      {/* Learning Sections */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "30px",
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        {learnTopics.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            style={{
              background: "rgba(255, 255, 255, 0.05)",
              borderRadius: "20px",
              padding: "30px",
              textAlign: "left",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.1)",
              boxShadow: "0 8px 25px rgba(0,0,0,0.4)",
              position: "relative",
            }}
          >
            <div
              style={{
                height: "5px",
                width: "60px",
                borderRadius: "5px",
                background: item.color,
                marginBottom: "15px",
              }}
            />
            <h2 style={{ color: "#f9fafb", marginBottom: "10px" }}>
              {item.title}
            </h2>
            <p style={{ color: "#d1d5db", lineHeight: "1.6" }}>{item.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* AI Quote Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        style={{
          marginTop: "80px",
          fontSize: "1.2rem",
          color: "#9ca3af",
          fontStyle: "italic",
          maxWidth: "700px",
          marginInline: "auto",
        }}
      >
        “Fitness is no longer guesswork — it’s data, science, and AI working
        together to build a stronger you.”
      </motion.div>

      {/* Footer */}
      <div
        style={{
          textAlign: "center",
          marginTop: "60px",
          color: "#9ca3af",
          fontSize: "0.9rem",
        }}
      >
        © 2025 Gym Tracker | Learn Smarter, Train Harder 💪
      </div>
    </div>
  );
};

export default LearnPage;
