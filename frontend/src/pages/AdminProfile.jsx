import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import toast from "react-hot-toast";

const AdminProfile = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    password: "",
    profilePic: "",
    contactnumber: "",
  });
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState("");

  // ✅ Fetch Admin Profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        const { data } = await API.get("/admin/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProfile(data);
        setPreview(data.profilePic || "");
      } catch (err) {
        console.error("❌ Error fetching profile:", err);
        toast.error("Failed to load profile");
      }
    };
    fetchProfile();
  }, []);

  // ✅ Handle profile picture upload preview
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const previewURL = URL.createObjectURL(file);
      setPreview(previewURL);
      setProfile((prev) => ({ ...prev, profilePic: file }));
    }
  };

  // ✅ Update profile details
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("name", profile.name);
      formData.append("email", profile.email);
      formData.append("contactnumber", profile.contactnumber);
      if (profile.password) formData.append("password", profile.password);
      if (profile.profilePic instanceof File)
        formData.append("profilePic", profile.profilePic);

      const { data } = await API.put("/admin/profile", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("✅ Profile updated successfully!");
      setProfile((prev) => ({
        ...prev,
        password: "",
        profilePic: data.profilePic || prev.profilePic,
      }));
    } catch (err) {
      console.error("❌ Profile update failed:", err);
      toast.error("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{
        background: "linear-gradient(135deg, #111827, #1f2937)",
        color: "white",
        padding: "40px",
      }}
    >
      {/* 🏠 Home Button */}
      <button
        onClick={() => navigate("/admin")}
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
        }}
      >
        🏠
      </button>

      {/* Profile Card */}
      <div
        className="card"
        style={{
          background: "rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255,255,255,0.2)",
          padding: "40px",
          borderRadius: "20px",
          width: "400px",
          textAlign: "center",
          boxShadow: "0 8px 25px rgba(0,0,0,0.5)",
        }}
      >
        <h2 style={{ color: "#60a5fa", fontSize: "1.8rem", marginBottom: "20px" }}>
          👤 Admin Profile
        </h2>

        {/* Profile Picture */}
        <div style={{ marginBottom: "20px" }}>
          <img
            src={preview || "/images/default-avatar.png"}
            alt="Profile"
            style={{
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              objectFit: "cover",
              border: "3px solid #7c3aed",
              marginBottom: "10px",
            }}
          />
          <br />
          <label
            style={{
              cursor: "pointer",
              background: "linear-gradient(90deg, #2563eb, #7c3aed)",
              color: "white",
              padding: "6px 12px",
              borderRadius: "8px",
              fontSize: "0.9rem",
              fontWeight: "500",
            }}
          >
            📸 Change Photo
            <input
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={handleImageChange}
            />
          </label>
        </div>

        {/* Profile Form */}
        <form
          onSubmit={handleUpdate}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            textAlign: "left",
          }}
        >
          <label style={{ fontSize: "0.9rem", color: "#cbd5e1" }}>Full Name</label>
          <input
            type="text"
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "none",
              background: "rgba(255,255,255,0.2)",
              color: "white",
            }}
          />

          <label style={{ fontSize: "0.9rem", color: "#cbd5e1" }}>Email</label>
          <input
            type="email"
            value={profile.email}
            onChange={(e) => setProfile({ ...profile, email: e.target.value })}
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "none",
              background: "rgba(255,255,255,0.2)",
              color: "white",
            }}
          />

          <label style={{ fontSize: "0.9rem", color: "#cbd5e1" }}>Phone Number</label>
          <input
            type="tel"
            placeholder="Enter contact number"
            value={profile.contactnumber}
            onChange={(e) =>
              setProfile({ ...profile, contactnumber: e.target.value })
            }
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "none",
              background: "rgba(255,255,255,0.2)",
              color: "white",
            }}
          />

          <label style={{ fontSize: "0.9rem", color: "#cbd5e1" }}>New Password</label>
          <input
            type="password"
            placeholder="Enter new password"
            value={profile.password}
            onChange={(e) => setProfile({ ...profile, password: e.target.value })}
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "none",
              background: "rgba(255,255,255,0.2)",
              color: "white",
            }}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              background: loading
                ? "#94a3b8"
                : "linear-gradient(90deg, #2563eb, #7c3aed)",
              padding: "12px",
              borderRadius: "8px",
              border: "none",
              fontWeight: "600",
              color: "white",
              cursor: loading ? "not-allowed" : "pointer",
              marginTop: "10px",
              transition: "all 0.3s ease",
            }}
          >
            {loading ? "⏳ Saving..." : "💾 Save Changes"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminProfile;
