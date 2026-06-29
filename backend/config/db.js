// =============================================
// config/db.js — MongoDB Connection
// =============================================

const mongoose = require('mongoose');

// This function connects our app to MongoDB
const connectDB = async () => {
  try {
    // mongoose.connect() returns a promise, so we await it
    // process.env.MONGO_URI comes from our .env file
    const conn = await mongoose.connect(process.env.MONGO_URI);

    // If successful, log the host we connected to
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // If connection fails, log the error and exit the process
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1); // Exit with failure code
  }
};

module.exports = connectDB;
