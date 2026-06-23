import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import toast from "react-hot-toast";

const CustomerDashboard = () => {
  const [workouts, setWorkouts] = useState([]);
  const [diets, setDiets] = useState([]);
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiPlan, setAiPlan] = useState(null);
  const navigate = useNavigate();

  // ✅ Fetch all dashboard data
  const fetchAllData = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("Unauthorized access. Please log in again.");
        navigate("/");
        return;
      }

      const [workoutRes, dietRes, progressRes] = await Promise.all([
        API.get("/customer/workout", { headers: { Authorization: `Bearer ${token}` } }),
        API.get("/customer/diet", { headers: { Authorization: `Bearer ${token}` } }),
        API.get("/customer/progress", { headers: { Authorization: `Bearer ${token}` } }),
      ]);

      setWorkouts(workoutRes.data || []);
      setDiets(dietRes.data || []);
      setProgress(progressRes.data || []);
    } catch (err) {
      console.error("❌ Error fetching dashboard data:", err);
      toast.error("⚠️ Failed to load dashboard data");
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  // ✅ Mark Workout
  const markWorkout = async (planId, status) => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      await API.post(
        `/customer/workout/${planId}/mark`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success(`Workout marked as ${status}`);
      fetchAllData();
    } catch (err) {
      console.error("❌ Error marking workout:", err);
      toast.error("Error updating workout");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Mark Diet
  const markDiet = async (dietId, status) => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      await API.post(
        `/customer/diet/${dietId}/mark`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success(`Meal marked as ${status}`);
      fetchAllData();
    } catch (err) {
      console.error("❌ Error marking diet:", err);
      toast.error("Error updating diet");
    } finally {
      setLoading(false);
    }
  };

  // ✅ AI Suggestion
  const handleAISuggestion = async () => {
    try {
      setAiLoading(true);
      const token = localStorage.getItem("token");
      const { data } = await API.post(
        "/customer/ai-suggest",
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAiPlan(data.plan);
      toast.success("✅ AI Plan generated successfully!");
    } catch (err) {
      console.error("AI Suggestion Error:", err);
      toast.error("Failed to generate AI plan");
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="container" style={{ padding: "20px", position: "relative" }}>
      {/* 🏠 Floating Home Button */}
      <button
        onClick={() => navigate("/")}
        style={{
          position: "fixed",
          top: "20px",
          right: "20px",
          background: "linear-gradient(135deg, #2563eb, #7c3aed)",
          color: "white",
          border: "none",
          borderRadius: "50%",
          width: "50px",
          height: "50px",
          fontSize: "1.4rem",
          fontWeight: "bold",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          boxShadow: "0 6px 20px rgba(0,0,0,0.5)",
          zIndex: 1000,
          transition: "all 0.25s ease",
        }}
        onMouseOver={(e) => {
          e.target.style.transform = "scale(1.1)";
          e.target.style.boxShadow = "0 0 15px #7c3aed";
        }}
        onMouseOut={(e) => {
          e.target.style.transform = "scale(1)";
          e.target.style.boxShadow = "0 6px 20px rgba(0,0,0,0.5)";
        }}
        title="Back to Home"
      >
        🏠
      </button>

      {/* Header */}
      <div
        className="card"
        style={{
          background: "linear-gradient(90deg, #2563eb, #7c3aed)",
          color: "white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "60px",
        }}
      >
        <h1 style={{ fontSize: "1.8rem", fontWeight: 700 }}>💪 Customer Dashboard</h1>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {/* 👤 Profile Button */}
          <button
            onClick={() => navigate("/profile")}
            style={{
              background: "#8b5cf6",
              border: "none",
              borderRadius: "8px",
              padding: "8px 12px",
              color: "white",
              fontWeight: 600,
              cursor: "pointer",
              transition: "0.2s ease",
            }}
            onMouseOver={(e) => (e.target.style.opacity = "0.9")}
            onMouseOut={(e) => (e.target.style.opacity = "1")}
          >
            👤 Profile
          </button>

          {/* 📊 View Progress */}
          <button
            onClick={() => navigate("/progress")}
            style={{
              background: "#0ea5e9",
              border: "none",
              borderRadius: "8px",
              padding: "8px 12px",
              color: "white",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            📊 Progress
          </button>

          {/* 🤖 Chat with AI */}
          <button
            onClick={() => navigate("/chat")}
            style={{
              background: "#9333ea",
              border: "none",
              borderRadius: "8px",
              padding: "8px 12px",
              color: "white",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            🤖 Chat
          </button>
        </div>
      </div>

      {/* 🏋️ Workout Section */}
      <div className="card" style={{ marginTop: "20px" }}>
        <h2>🏋️ Your Workout Plan</h2>
        {workouts.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Day</th>
                <th>Exercises</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {workouts.map((w) => (
                <tr key={w._id}>
                  <td>{w.day}</td>
                  <td>{Array.isArray(w.exercises) ? w.exercises.join(", ") : w.exercises}</td>
                  <td>
                    <button
                      onClick={() => markWorkout(w._id, "Done")}
                      disabled={loading}
                      style={{ background: "#10b981" }}
                    >
                      ✅
                    </button>
                    <button
                      onClick={() => markWorkout(w._id, "Skipped")}
                      disabled={loading}
                      style={{ background: "#ef4444", marginLeft: "6px" }}
                    >
                      ❌
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No workout plan assigned yet.</p>
        )}
      </div>

      {/* 🤖 AI Suggestion */}
      <div style={{ textAlign: "center", marginTop: "25px" }}>
        <button
          onClick={handleAISuggestion}
          disabled={aiLoading}
          style={{
            background: aiLoading ? "#94a3b8" : "#7c3aed",
            cursor: aiLoading ? "not-allowed" : "pointer",
            padding: "12px 20px",
            fontSize: "1rem",
            fontWeight: "600",
            borderRadius: "8px",
            color: "white",
          }}
        >
          {aiLoading ? "⚙️ Generating..." : "🤖 Generate AI Workout + Diet Plan"}
        </button>
      </div>

      {/* 🥗 Diet Section */}
      <div className="card" style={{ marginTop: "20px" }}>
        <h2>🥗 Your Diet Plan</h2>
        {diets.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Meal Time</th>
                <th>Food Items</th>
                <th>Calories</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {diets.map((d) => (
                <tr key={d._id}>
                  <td>{d.meal_time}</td>
                  <td>{d.food_items}</td>
                  <td>{d.calories}</td>
                  <td>
                    <button
                      onClick={() => markDiet(d._id, "Taken")}
                      disabled={loading}
                      style={{ background: "#10b981" }}
                    >
                      ✅
                    </button>
                    <button
                      onClick={() => markDiet(d._id, "Skipped")}
                      disabled={loading}
                      style={{ background: "#ef4444", marginLeft: "6px" }}
                    >
                      ❌
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No diet plan assigned yet.</p>
        )}
      </div>

      {/* 📈 Progress Summary */}
      <div className="card" style={{ marginTop: "20px" }}>
        <h2>📈 Your Progress Summary</h2>
        {Array.isArray(progress) && progress.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Details</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {progress.map((p, i) => {
                const hasWorkout = p.workout && typeof p.workout === "object";
                const hasDiet = p.diet && typeof p.diet === "object";
                let type = hasWorkout ? "Workout" : hasDiet ? "Diet" : "N/A";
                let details = hasWorkout
                  ? `${p.workout.day || ""}: ${Array.isArray(p.workout.exercises)
                      ? p.workout.exercises.join(", ")
                      : p.workout.exercises}`
                  : hasDiet
                  ? `${p.diet.meal_time || ""}: ${p.diet.food_items || ""}`
                  : "N/A";

                return (
                  <tr key={i}>
                    <td>{p.date ? new Date(p.date).toLocaleString() : "Unknown Date"}</td>
                    <td>{type}</td>
                    <td>{details}</td>
                    <td
                      style={{
                        color:
                          p.status === "Done" || p.status === "Taken"
                            ? "#10b981"
                            : "#ef4444",
                        fontWeight: 600,
                      }}
                    >
                      {p.status || "N/A"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <p>No progress updates yet.</p>
        )}
      </div>

      {/* 🤖 AI Plan Display */}
      {aiPlan && (
        <div
          className="card"
          style={{
            border: "2px solid #7c3aed",
            backgroundColor: "#1e1e2f",
            color: "#f8fafc",
            marginTop: "20px",
            padding: "15px",
            borderRadius: "10px",
          }}
        >
          <h2 style={{ color: "#c084fc" }}>🤖 AI Personalized Plan</h2>
          <h3 style={{ color: "#60a5fa", marginTop: "10px" }}>🏋️ Workout Plan</h3>
          <pre style={{ whiteSpace: "pre-wrap" }}>{aiPlan.workout}</pre>
          <h3 style={{ color: "#4ade80", marginTop: "10px" }}>🥗 Diet Plan</h3>
          <pre style={{ whiteSpace: "pre-wrap" }}>{aiPlan.diet}</pre>
        </div>
      )}
    </div>
  );
};

export default CustomerDashboard;
