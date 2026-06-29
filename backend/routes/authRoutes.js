// =============================================
// routes/authRoutes.js — Register & Login
// =============================================

const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

// =============================================
// Helper: Generate JWT Token
// =============================================
// This function creates a JWT token containing the user's ID.
// The token expires in 7 days — after that, the user must log in again.
const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },           // Payload: data stored inside the token
    process.env.JWT_SECRET,   // Secret key to sign the token
    { expiresIn: '7d' }       // Token expiration time
  );
};

// =============================================
// POST /api/auth/register
// =============================================
// Register a new user
router.post('/register', async (req, res) => {
  try {
    // Destructure name, email, password from the request body
    const { name, email, password } = req.body;

    // Basic validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please provide name, email, and password' });
    }

    // Check if a user with this email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }

    // Create a new user (password is hashed automatically by the pre-save hook in User.js)
    const user = await User.create({ name, email, password });

    // Respond with the user info and a JWT token
    res.status(201).json({
      message: 'User registered successfully!',
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error('Register error:', error.message);
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// =============================================
// POST /api/auth/login
// =============================================
// Login an existing user
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Basic validation
    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    // Find the user by email
    const user = await User.findOne({ email });

    // Check if user exists AND if the password matches
    // user.matchPassword() is the method we defined in User.js
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // If credentials are correct, send back user info + JWT token
    // The frontend will store this token in localStorage
    res.json({
      message: 'Login successful!',
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error('Login error:', error.message);
    res.status(500).json({ message: 'Server error during login' });
  }
});

module.exports = router;
