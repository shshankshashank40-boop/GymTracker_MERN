require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const aiChatRoutes = require("./routes/aiChat");
const path = require("path");
// Initialize app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Environment variables
const PORT = process.env.PORT || 5001;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/gymtracker';

// MongoDB Connection
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected successfully');
    console.log('📦 Connected to DB:', mongoose.connection.name);
  })
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/customer', require('./routes/customer'));
app.use("/api/ai", aiChatRoutes);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));


// Root route
app.get('/', (req, res) => {
  res.send({ ok: true, msg: 'Gym Tracker API is running' });
});

// Start server
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
require('./utils/reminderCron');
