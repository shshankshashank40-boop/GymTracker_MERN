import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FaInstagram, FaWhatsapp, FaTwitter } from "react-icons/fa";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        backgroundImage: "url('/images/gym-landing-bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        color: "white",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.65)",
          zIndex: 1,
        }}
      />

      {/* Navbar */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 30px",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Left: Social Icons */}
        <div
          style={{
            display: "flex",
            gap: "15px",
            fontSize: "1.3rem",
          }}
        >
          <a href="https://instagram.com" target="_blank" rel="noreferrer" style={{ color: "white" }}>
            <FaInstagram />
          </a>
          <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" style={{ color: "white" }}>
            <FaWhatsapp />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" style={{ color: "white" }}>
            <FaTwitter />
          </a>
        </div>

        {/* Right: Navigation */}
        <div
          style={{
            display: "flex",
            gap: "20px",
            fontWeight: 600,
            flexWrap: "wrap",
          }}
        >
          <button onClick={() => navigate("/plans")} style={navButton}>Plans</button>
          <button onClick={() => navigate("/learn")} style={navButton}>Learn</button>
          <button onClick={() => navigate("/contact")} style={navButton}>Contact</button>
        </div>
      </nav>

      {/* Hero Section */}
      <div
        style={{
          zIndex: 2,
          position: "relative",
          textAlign: "center",
          marginTop: "8vh",
          padding: "0 20px",
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            fontSize: "clamp(2rem, 6vw, 3rem)",
            fontWeight: "700",
            color: "#fff",
            marginBottom: "15px",
          }}
        >
          🧠 AI-Powered Fitness for the Future
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{
            fontSize: "clamp(1rem, 3vw, 1.3rem)",
            color: "#d1d5db",
            margin: "0 auto",
            maxWidth: "600px",
            lineHeight: "1.6",
          }}
        >
          Transform your workouts and nutrition with personalized AI insights.
          Built to track, guide, and motivate your journey every day.
        </motion.p>

        {/* Buttons */}
        <div
          style={{
            marginTop: "40px",
            display: "flex",
            justifyContent: "center",
            gap: "15px",
            flexWrap: "wrap",
          }}
        >
          <button onClick={() => navigate("/register")} style={primaryButton}>Join Now</button>
          <button onClick={() => navigate("/login")} style={secondaryButton}>Login</button>
        </div>
      </div>

      {/* Footer */}
      <footer
        style={{
          textAlign: "center",
          padding: "15px 10px",
          fontSize: "clamp(0.8rem, 2vw, 0.9rem)",
          color: "#9ca3af",
          zIndex: 2,
          position: "relative",
        }}
      >
        © 2025 Gym Tracker — All rights reserved| Shashank K M
      </footer>
    </div>
  );
};

const navButton = {
  background: "none",
  border: "none",
  color: "white",
  fontSize: "clamp(1rem, 2.5vw, 1.1rem)",
  cursor: "pointer",
  transition: "0.3s",
};
const primaryButton = {
  background: "linear-gradient(90deg, #2563eb, #7c3aed)",
  padding: "12px 24px",
  borderRadius: "10px",
  border: "1px solid rgba(255,255,255,0.5)",
  color: "white",
  fontWeight: "600",
  fontSize: "clamp(0.9rem, 2.5vw, 1rem)",
  cursor: "pointer",
};
const secondaryButton = {
  ...primaryButton,
  background: "linear-gradient(90deg, #2563eb, #7c3aed)",
  border: "1px solid rgba(255,255,255,0.5)",
};

export default LandingPage;
