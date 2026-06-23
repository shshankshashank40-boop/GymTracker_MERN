import React from "react";
import { useNavigate } from "react-router-dom";

const FloatingAIButton = () => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate("/chat")}
      style={{
        position: "fixed",
        bottom: "24px",
        right: "24px",
        background: "linear-gradient(135deg, #7c3aed, #2563eb)",
        color: "#fff",
        border: "none",
        borderRadius: "50%",
        width: "64px",
        height: "64px",
        fontSize: "26px",
        fontWeight: "bold",
        boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
        cursor: "pointer",
        zIndex: 9999,
        transition: "transform 0.2s ease-in-out, box-shadow 0.3s",
        animation: "pulse 2s infinite",
      }}
      onMouseEnter={(e) => (e.target.style.transform = "scale(1.1)")}
      onMouseLeave={(e) => (e.target.style.transform = "scale(1.0)")}
      title="Chat with AI Assistant"
    >
      🤖
    </button>
  );
};

export default FloatingAIButton;
