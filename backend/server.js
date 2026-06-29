// =============================================
// server.js — The entry point of our backend
// =============================================

// Load environment variables from .env file FIRST
// This must be called before using process.env anywhere
const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// Import our route files
const authRoutes = require('./routes/authRoutes');
const todoRoutes = require('./routes/todoRoutes');

// Initialize the Express application
const app = express();

// =============================================
// Connect to MongoDB
// =============================================
connectDB();

// =============================================
// Middleware (runs on every request)
// =============================================

// CORS allows our React frontend (running on a different port) to talk to this server
app.use(cors());

// express.json() lets us read JSON bodies from incoming requests (e.g., req.body)
app.use(express.json());

// =============================================
// Routes
// =============================================

// Any request to /api/auth will be handled by authRoutes
app.use('/api/auth', authRoutes);

// Any request to /api/todos will be handled by todoRoutes
// These routes are PROTECTED — they require a valid JWT token
app.use('/api/todos', todoRoutes);

// A simple test route to check if the server is running
app.get('/', (req, res) => {
  res.json({ message: 'MERN Todo API is running! 🚀' });
});

// =============================================
// Start the Server
// =============================================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
