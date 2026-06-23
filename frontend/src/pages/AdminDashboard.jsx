import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import toast from "react-hot-toast";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [customers, setCustomers] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showSection, setShowSection] = useState("customers");

  // ✅ Fetch data
  const fetchData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const [custRes, payRes] = await Promise.all([
        API.get("/admin/customers", { headers: { Authorization: `Bearer ${token}` } }),
        API.get("/admin/payments", { headers: { Authorization: `Bearer ${token}` } }),
      ]);
      setCustomers(custRes.data || []);
      setPayments(payRes.data || []);
    } catch (err) {
      console.error("❌ Error loading admin data:", err);
      toast.error("Failed to load admin data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ==============================
  // 🧠 Generate AI Plan
  // ==============================
  const handleGenerateAIPlan = async (userId) => {
    try {
      const token = localStorage.getItem("token");
      toast.loading("🤖 Generating AI Plan...");
      const { data } = await API.post(`/admin/generate-ai-plan/${userId}`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.dismiss();
      toast.success(data.msg || "AI Plan generated!");
    } catch (err) {
      console.error("❌ AI Plan Error:", err);
      toast.dismiss();
      toast.error("Failed to generate AI plan");
    }
  };

  // ==============================
  // 🗑️ Delete Customer
  // ==============================
  const handleDeleteCustomer = async (id) => {
    if (!window.confirm("Are you sure you want to delete this customer?")) return;
    try {
      const token = localStorage.getItem("token");
      await API.delete(`/admin/customers/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("Customer deleted!");
      fetchData();
    } catch (err) {
      console.error("❌ Delete Error:", err);
      toast.error("Failed to delete customer");
    }
  };

  // ==============================
  // ✉️ Send Reminder Email
  // ==============================
  const handleSendReminder = async (paymentId) => {
    try {
      const token = localStorage.getItem("token");
      toast.loading("📨 Sending reminder...");
      const { data } = await API.post(
        `/admin/payments/${paymentId}/remind`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.dismiss();
      toast.success(data.msg || "Reminder sent!");
    } catch (err) {
      console.error("❌ Reminder Error:", err);
      toast.dismiss();
      toast.error("Failed to send reminder");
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
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          boxShadow: "0 6px 20px rgba(0,0,0,0.5)",
          zIndex: 1000,
          transition: "all 0.25s ease",
        }}
      >
        🏠
      </button>

      {/* Header */}
      <div
        className="card"
        style={{
          background: "linear-gradient(90deg, #9333ea, #2563eb)",
          color: "white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "60px",
        }}
      >
        <h1 style={{ fontSize: "1.8rem", fontWeight: 700 }}>🧑‍💼 Admin Dashboard</h1>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <button
            onClick={() => setShowSection("customers")}
            style={{ background: "#0ea5e9" }}
          >
            👥 Manage Customers
          </button>
          <button
            onClick={() => setShowSection("payments")}
            style={{ background: "#7c3aed" }}
          >
            💰 Manage Payments
          </button>
          <button
            onClick={() => navigate("/admin/profile")}
            style={{ background: "#f59e0b" }}
          >
            👤 Profile
          </button>
        </div>
      </div>

      {/* 👥 Customer Section */}
      {showSection === "customers" && (
        <div className="card" style={{ marginTop: "20px" }}>
          <h2>👥 Customers</h2>
          {customers.length > 0 ? (
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Membership</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((c) => (
                  <tr key={c._id}>
                    <td>{c.name}</td>
                    <td>{c.email}</td>
                    <td>{c.membership_type}</td>
                    <td>
                      <button
                        onClick={() => handleGenerateAIPlan(c._id)}
                        style={{
                          background: "#9333ea",
                          color: "white",
                          borderRadius: "6px",
                          padding: "5px 10px",
                          marginRight: "6px",
                        }}
                      >
                        🤖 AI Plan
                      </button>
                      <button
                        onClick={() => handleDeleteCustomer(c._id)}
                        style={{
                          background: "#ef4444",
                          color: "white",
                          borderRadius: "6px",
                          padding: "5px 10px",
                        }}
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>No customers found.</p>
          )}
        </div>
      )}

      {/* 💸 Payments Section */}
      {showSection === "payments" && (
        <div className="card" style={{ marginTop: "20px" }}>
          <h2>💸 Payments</h2>
          {payments.length > 0 ? (
            <table>
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Month</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((p) => (
                  <tr key={p._id}>
                    <td>{p.user?.name || "N/A"}</td>
                    <td>{p.month}</td>
                    <td>₹{p.amount}</td>
                    <td
                      style={{
                        color: p.status === "paid" ? "#10b981" : "#ef4444",
                        fontWeight: 600,
                      }}
                    >
                      {p.status}
                    </td>
                    <td>
                      <button
                        onClick={() => handleSendReminder(p._id)}
                        style={{
                          background: "#2563eb",
                          color: "white",
                          borderRadius: "6px",
                          padding: "5px 10px",
                        }}
                      >
                        ✉️ Send Reminder
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>No payments recorded.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
