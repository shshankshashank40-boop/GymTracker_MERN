import React, { useState, useEffect } from "react";
import API from "../api";
import jwtDecode from "jwt-decode";
import toast from "react-hot-toast";

const AIChat = () => {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "👋 Hey there! I'm your AI fitness assistant. How can I help you today?" },
  ]);
  const [input, setInput] = useState("");
  const [userName, setUserName] = useState("");
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);

  // Decode user info from token
  useEffect(() => {
    try {
      const token = localStorage.getItem("token");
      if (token) {
        const decoded = jwtDecode(token);
        setUserName(decoded.name || "User");
        setRole(decoded.role || "");
      }
    } catch (err) {
      console.error("Token decode error:", err);
    }
  }, []);

  // Send message to backend AI API
  const sendMessage = async () => {
    if (!input.trim()) return;
    const newMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, newMsg]);
    setInput("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      const { data } = await API.post(
        "/ai/chat",
        { message: input },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const botReply = data.reply || "🤖 Sorry, I couldn't process that.";
      setMessages((prev) => [...prev, { sender: "bot", text: botReply }]);
    } catch (err) {
      console.error("AI chat failed:", err);
      toast.error("AI chat failed. Please try again later.");
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "⚠️ I'm having trouble replying right now." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Handle Enter key press
  const handleKeyDown = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="container">
      {/* Chat Header */}
      <div
        className="card"
        style={{
          background: "linear-gradient(to right, #7c3aed, #2563eb)",
          color: "#fff",
          textAlign: "center",
          fontWeight: "600",
          fontSize: "18px",
        }}
      >
        💬 Chat with AI – {userName || "Guest"} {role && `(${role})`}
      </div>

      {/* Chat Window */}
      <div
        className="card"
        style={{
          height: "60vh",
          overflowY: "auto",
          background: "rgba(255, 255, 255, 0.04)",
        }}
      >
        {messages.map((msg, idx) => (
          <div
            key={idx}
            style={{
              alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
              background:
                msg.sender === "user"
                  ? "linear-gradient(to right, #2563eb, #7c3aed)"
                  : "rgba(255, 255, 255, 0.08)",
              color: msg.sender === "user" ? "#fff" : "#e5e7eb",
              padding: "10px 14px",
              borderRadius: "10px",
              margin: "6px 0",
              maxWidth: "80%",
            }}
          >
            {msg.text}
          </div>
        ))}
        {loading && (
          <div style={{ color: "#9ca3af", fontStyle: "italic", marginTop: "4px" }}>
            🤖 Thinking...
          </div>
        )}
      </div>

      {/* Input Box */}
      <div className="card" style={{ flexDirection: "row", gap: "8px", alignItems: "center" }}>
        <input
          type="text"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          style={{ flex: 1 }}
        />
        <button onClick={sendMessage} disabled={loading}>
          {loading ? "Sending..." : "Send"}
        </button>
      </div>
    </div>
  );
};

export default AIChat;
