import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const PlansPage = () => {
  const navigate = useNavigate();

  const plans = [
    {
      name: "Basic Plan",
      price: "₹499 / month",
      features: [
        "Access to gym equipment",
        "Manual workout updates",
        "Community group access",
        "Email support",
      ],
      color: "linear-gradient(135deg, #3b82f6, #2563eb)",
    },
    {
      name: "Gold Plan",
      price: "₹999 / month",
      features: [
        "AI-powered workout plans",
        "Personalized diet tracking",
        "Advanced progress insights",
        "Priority email + chat support",
      ],
      color: "linear-gradient(135deg, #f59e0b, #ef4444)",
    },
    {
      name: "Platinum Plan",
      price: "₹1499 / month",
      features: [
        "Full AI fitness coach access",
        "Custom nutrition assistant",
        "Weekly progress reports",
        "1-on-1 virtual trainer sessions",
      ],
      color: "linear-gradient(135deg, #7c3aed, #9333ea)",
    },
  ];

  return (
    <div
      style={{
        background: "linear-gradient(180deg, #0b1220, #111827)",
        minHeight: "100vh",
        color: "white",
        padding: "60px 20px",
      }}
    >
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: "center", marginBottom: "50px" }}
      >
        <h1 style={{ fontSize: "2.8rem", fontWeight: "700", color: "#60a5fa" }}>
          💪 Choose Your Fitness Journey
        </h1>
        <p style={{ color: "#d1d5db", marginTop: "10px", fontSize: "1.2rem" }}>
          Whether you’re starting out or going pro — we’ve got a plan for you.
        </p>
      </motion.div>

      {/* Plans Section */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "30px",
          justifyContent: "center",
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        {plans.map((plan, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
            style={{
              background: "rgba(255, 255, 255, 0.05)",
              borderRadius: "20px",
              padding: "30px 20px",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              textAlign: "center",
              boxShadow: "0 8px 25px rgba(0, 0, 0, 0.4)",
            }}
          >
            <div
              style={{
                background: plan.color,
                padding: "10px 0",
                borderRadius: "12px",
                fontWeight: "600",
                marginBottom: "20px",
              }}
            >
              {plan.name}
            </div>

            <h2 style={{ fontSize: "1.5rem", marginBottom: "15px" }}>
              {plan.price}
            </h2>

            <ul
              style={{
                listStyle: "none",
                padding: 0,
                color: "#d1d5db",
                lineHeight: "1.8",
                fontSize: "0.95rem",
                marginBottom: "25px",
              }}
            >
              {plan.features.map((f, j) => (
                <li key={j}>✅ {f}</li>
              ))}
            </ul>

            <button
              onClick={() => navigate("/register")}
              style={{
                background: plan.color,
                padding: "10px 20px",
                borderRadius: "10px",
                border: "none",
                fontWeight: "600",
                color: "white",
                cursor: "pointer",
                transition: "transform 0.2s ease",
              }}
              onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
              onMouseOut={(e) => (e.target.style.transform = "scale(1.0)")}
            >
              Join Now
            </button>
          </motion.div>
        ))}
      </div>

      {/* Footer */}
      <div
        style={{
          textAlign: "center",
          marginTop: "60px",
          color: "#9ca3af",
          fontSize: "0.9rem",
        }}
      >
        © 2025 Gym Tracker | Powered by AI Fitness Technology
      </div>
    </div>
  );
};

export default PlansPage;
