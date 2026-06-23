import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import LandingPage from "./pages/LandingPage"
import Login from './pages/Login'
import Register from './pages/Register'
import AdminDashboard from './pages/AdminDashboard'
import CustomerDashboard from './pages/CustomerDashboard'
import ProgressPage from "./pages/ProgressPage"
import PlansPage from "./pages/PlansPage"
import LearnPage from "./pages/LearnPage"
import ContactPage from "./pages/ContactPage"
import FloatingAIButton from "./components/FloatingAIButton"
import { Toaster } from "react-hot-toast"
import PageTransition from "./components/PageTransition"
import CustomerProfile from './pages/CustomerProfile'
import AdminProfile from './pages/AdminProfile'
import AIChat from "./pages/AIChat";

import './styles.css'

// ✅ Wrap all routes with PageTransition for smooth fade animation
function AnimatedRoutes() {
  return (
    <PageTransition>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/customer" element={<CustomerDashboard />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="/plans" element={<PlansPage />} />
        <Route path="/learn" element={<LearnPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/profile" element={<CustomerProfile />} />
        <Route path="/admin/profile" element={<AdminProfile />} />
        <Route path="/chat" element={<AIChat />} />


       
      </Routes>
    </PageTransition>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
      <FloatingAIButton />
      <Toaster position="top-center" reverseOrder={false} />
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(<App />);
