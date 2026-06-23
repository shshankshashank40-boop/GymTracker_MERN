import React from "react";
import { motion } from "framer-motion";

const ContactPage = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Message sent! Our team will contact you soon.");
  };

  return (
    <div
      style={{
        background: "linear-gradient(180deg, #0b1220, #111827)",
        minHeight: "100vh",
        color: "white",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px 20px",
      }}
    >
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: "center", marginBottom: "40px" }}
      >
        <h1 style={{ fontSize: "2.5rem", fontWeight: "700", color: "#60a5fa" }}>
          📩 Contact Us
        </h1>
        <p style={{ color: "#d1d5db", marginTop: "10px", fontSize: "1.1rem" }}>
          Have questions? We’d love to help. Reach out and we’ll respond with a
          personalized touch from our AI-powered team.
        </p>
      </motion.div>

      {/* Contact Form */}
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        style={{
          width: "100%",
          maxWidth: "500px",
          background: "rgba(255, 255, 255, 0.08)",
          backdropFilter: "blur(10px)",
          padding: "40px",
          borderRadius: "20px",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          boxShadow: "0 8px 25px rgba(0,0,0,0.4)",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <input
          type="text"
          placeholder="Your Name"
          required
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "none",
            outline: "none",
            background: "rgba(255,255,255,0.1)",
            color: "white",
            fontSize: "1rem",
          }}
        />
        <input
          type="email"
          placeholder="Your Email"
          required
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "none",
            outline: "none",
            background: "rgba(255,255,255,0.1)",
            color: "white",
            fontSize: "1rem",
          }}
        />
        <textarea
          placeholder="Your Message"
          rows="5"
          required
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "none",
            outline: "none",
            background: "rgba(255,255,255,0.1)",
            color: "white",
            fontSize: "1rem",
            resize: "none",
          }}
        />

        <button
          type="submit"
          style={{
            background: "linear-gradient(90deg, #2563eb, #7c3aed)",
            border: "none",
            borderRadius: "10px",
            padding: "12px",
            fontWeight: "600",
            fontSize: "1rem",
            color: "white",
            cursor: "pointer",
            transition: "transform 0.2s ease, opacity 0.2s ease",
          }}
          onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
          onMouseOut={(e) => (e.target.style.transform = "scale(1.0)")}
        >
          Send Message
        </button>
      </motion.form>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        style={{
          textAlign: "center",
          marginTop: "50px",
          color: "#9ca3af",
          fontSize: "0.9rem",
        }}
      >
        © 2025 Gym Tracker | Your AI Fitness Companion
      </motion.div>
    </div>
  );
};

export default ContactPage;
