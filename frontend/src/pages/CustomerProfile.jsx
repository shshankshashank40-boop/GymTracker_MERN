import React, { useEffect, useState } from "react";
import API from "../api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const CustomerProfile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // ✅ Fetch logged-in user info
  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("Unauthorized access. Please log in again.");
        navigate("/login");
        return;
      }

      const { data } = await API.get("/customer/profile", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(data);
    } catch (err) {
      console.error("❌ Error fetching profile:", err);
      toast.error("Failed to load profile data");
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // ✅ Handle form field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Handle profile update
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const { data } = await API.put(
        "/customer/profile",
        { ...user },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("✅ Profile updated successfully!");
      setUser(data);
    } catch (err) {
      console.error("❌ Error updating profile:", err);
      toast.error("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <p style={{ textAlign: "center", marginTop: "20px" }}>Loading...</p>;

  return (
    <div className="container" style={{ marginTop: "30px" }}>
      {/* Header */}
      <div
        className="card"
        style={{
          background: "linear-gradient(90deg, #2563eb, #7c3aed)",
          color: "white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1 style={{ fontSize: "1.6rem" }}>👤 My Profile</h1>

        {/* Back to Dashboard */}
        <button
          onClick={() => navigate("/customer")}
          style={{
            background: "rgba(255,255,255,0.2)",
            color: "white",
            border: "none",
            borderRadius: "50%",
            width: "40px",
            height: "40px",
            fontSize: "1.2rem",
            cursor: "pointer",
          }}
          title="Back to Dashboard"
        >
          🔙
        </button>
      </div>

      {/* Profile Form */}
      <div className="card" style={{ marginTop: "20px" }}>
        <form onSubmit={handleUpdate}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
            <div>
              <label>Name</label>
              <input name="name" value={user.name || ""} onChange={handleChange} disabled />
            </div>
            <div>
              <label>Email</label>
              <input name="email" value={user.email || ""} disabled />
            </div>
            <div>
              <label>Phone</label>
              <input name="phone" value={user.phone || ""} onChange={handleChange} />
            </div>
            <div>
              <label>Gender</label>
              <select name="gender" value={user.gender || ""} onChange={handleChange}>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label>Age</label>
              <input type="number" name="age" value={user.age || ""} onChange={handleChange} />
            </div>
            <div>
              <label>Height (cm)</label>
              <input type="number" name="height" value={user.height || ""} onChange={handleChange} />
            </div>
            <div>
              <label>Weight (kg)</label>
              <input type="number" name="weight" value={user.weight || ""} onChange={handleChange} />
            </div>
            <div>
              <label>Membership</label>
              <input name="membership_type" value={user.membership_type || ""} disabled />
            </div>
            <div style={{ gridColumn: "1 / span 2" }}>
              <label>Fitness Goal</label>
              <textarea
                name="fitness_goal"
                value={user.fitness_goal || ""}
                onChange={handleChange}
                rows="3"
              ></textarea>
            </div>
          </div>

          <div style={{ textAlign: "center", marginTop: "20px" }}>
            <button
              type="submit"
              disabled={loading}
              style={{
                background: loading ? "#9ca3af" : "linear-gradient(90deg, #2563eb, #7c3aed)",
                color: "white",
                border: "none",
                padding: "10px 18px",
                borderRadius: "8px",
                fontWeight: "600",
                cursor: loading ? "not-allowed" : "pointer",
              }}
            >
              {loading ? "Saving..." : "💾 Update Profile"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CustomerProfile;
