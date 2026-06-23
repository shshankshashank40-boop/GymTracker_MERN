import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post('/auth/login', { email, password });
      localStorage.setItem('token', data.token);
      setMsg('✅ Login successful! Redirecting...');
      setTimeout(() => {
        if (data.user.role === 'admin') navigate('/admin');
        else navigate('/customer');
      }, 1000);
    } catch (err) {
      console.error(err);
      setMsg(err.response?.data?.msg || '❌ Invalid credentials');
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

      {/* Login box */}
      <div
        style={{
          zIndex: 2,
          background: "rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(12px)",
          borderRadius: "20px",
          border: "1px solid rgba(255, 255, 255, 0.2)",
          padding: "40px",
          width: "360px",
          textAlign: "center",
          color: "white",
          boxShadow: "0 0 20px rgba(0,0,0,0.3)",
        }}
      >
        <h2 style={{ fontSize: "26px", marginBottom: "20px", color: "#60a5fa" }}>
          🏋️ User/Admin Login
        </h2>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: "none",
              background: "rgba(255,255,255,0.2)",
              color: "white",
            }}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: "none",
              background: "rgba(255,255,255,0.2)",
              color: "white",
            }}
            required
          />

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
            Login
          </button>
        </form>

        <p style={{ marginTop: "20px", fontSize: "14px" }}>
          Don’t have an account?{" "}
          <Link to="/register" style={{ color: "#60a5fa", textDecoration: "underline" }}>
            Register here
          </Link>
        </p>

        {msg && <p style={{ marginTop: "12px", color: "#fbbf24" }}>{msg}</p>}
      </div>
    </div>
  );
};

export default Login;
