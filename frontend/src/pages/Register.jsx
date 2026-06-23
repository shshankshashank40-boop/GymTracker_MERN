import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";
import toast from "react-hot-toast";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    gender: "",
    age: "",
    height: "",
    weight: "",
    membership_type: "Basic",
    fitness_goal: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword)
      return toast.error("Passwords do not match!");

    try {
      const { data } = await API.post("/auth/register", formData);
      toast.success("✅ Registered successfully!");
      setTimeout(() => navigate("/"), 1000);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.msg || "Registration failed!");
    }
  };

  return (
    <div
      style={{
        backgroundImage: "url('/images/gym-bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
      }}
    >
      {/* Dark overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0, 0, 0, 0.6)",
          zIndex: 1,
        }}
      />

      {/* Register box */}
      <div
        style={{
          zIndex: 2,
          background: "rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(12px)",
          borderRadius: "20px",
          border: "1px solid rgba(255, 255, 255, 0.2)",
          padding: "40px",
          width: "400px",
          textAlign: "center",
          color: "white",
          boxShadow: "0 0 20px rgba(0,0,0,0.3)",
        }}
      >
        <h2
          style={{
            fontSize: "26px",
            marginBottom: "20px",
            color: "#60a5fa",
            fontWeight: "bold",
          }}
        >
          🏋️ Create Your Account
        </h2>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <div style={{ display: "flex", gap: "8px" }}>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
              style={{ ...inputStyle, width: "50%" }}
            >
              <option value="">Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>

            <input
              type="number"
              name="age"
              placeholder="Age"
              value={formData.age}
              onChange={handleChange}
              required
              style={{ ...inputStyle, width: "50%" }}
            />
          </div>

          <div style={{ display: "flex", gap: "8px" }}>
            <input
              type="number"
              name="height"
              placeholder="Height (cm)"
              value={formData.height}
              onChange={handleChange}
              style={{ ...inputStyle, width: "50%" }}
            />
            <input
              type="number"
              name="weight"
              placeholder="Weight (kg)"
              value={formData.weight}
              onChange={handleChange}
              style={{ ...inputStyle, width: "50%" }}
            />
          </div>

          <select
            name="membership_type"
            value={formData.membership_type}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="Basic">Basic</option>
            <option value="Gold">Gold</option>
            <option value="Platinum">Platinum</option>
          </select>

          <select
            name="fitness_goal"
            value={formData.fitness_goal}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="">Select Fitness Goal</option>
            <option value="Weight Loss">Weight Loss</option>
            <option value="Muscle Gain">Muscle Gain</option>
            <option value="Endurance">Endurance</option>
            <option value="General Fitness">General Fitness</option>
          </select>

          <button
            type="submit"
            style={{
              background: "linear-gradient(90deg, #2563eb, #7c3aed)",
              padding: "12px",
              borderRadius: "8px",
              border: "none",
              fontWeight: "600",
              color: "white",
              cursor: "pointer",
              marginTop: "10px",
            }}
          >
            Register
          </button>
        </form>

        <p style={{ marginTop: "20px", fontSize: "14px" }}>
          Already have an account?{" "}
          <Link to="/" style={{ color: "#60a5fa", textDecoration: "underline" }}>
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

// 🔹 Reusable input style (same as Login)
const inputStyle = {
  padding: "12px",
  borderRadius: "8px",
  border: "none",
  background: "rgba(255,255,255,0.2)",
  color: "white",
};

export default Register;
