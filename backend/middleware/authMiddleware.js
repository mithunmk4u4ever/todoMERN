// =============================================
// middleware/authMiddleware.js — JWT Protection
// =============================================
// Middleware is a function that runs BETWEEN the request and the route handler.
// This middleware checks if the incoming request has a valid JWT token.
// If yes → the request proceeds. If no → send a 401 Unauthorized error.

const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  // JWT tokens are sent in the Authorization header like:
  // Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer ')
  ) {
    try {
      // Extract just the token part (remove "Bearer " prefix)
      token = req.headers.authorization.split(' ')[1];
      console.log("token",token)

      // Verify the token using our secret key
      // jwt.verify() will throw an error if the token is invalid or expired
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      // decoded will look like: { id: 'user_mongodb_id', iat: ..., exp: ... }

      // Find the user in the database using the ID from the token
      // .select('-password') means: return everything EXCEPT the password field
      req.user = await User.findById(decoded.id).select('-password');

      // Call next() to pass control to the actual route handler
      next();
    } catch (error) {
      console.error('Token verification failed:', error.message);
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  // If no token was found in the header
  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token provided' });
  }
};

module.exports = { protect };
