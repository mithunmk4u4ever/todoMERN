// =============================================
// models/User.js — User Schema
// =============================================
// A "schema" defines the structure of a document in MongoDB.
// Think of it like a blueprint for each user record.

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs'); // Used to hash passwords

const userSchema = new mongoose.Schema(
  {
    // The user's name
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true, // Removes whitespace from both ends
    },

    // The user's email (must be unique — no two users can share the same email)
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true, // Store emails in lowercase to avoid case issues
      trim: true,
    },

    // The user's password (we will HASH this before saving)
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
    },
  },
  {
    // Automatically adds createdAt and updatedAt fields
    timestamps: true,
  }
);

// =============================================
// Pre-save Hook — Hash password before saving
// =============================================
// This runs automatically before a user document is saved to the database.
// We NEVER store plain text passwords — always hash them!
userSchema.pre('save', async function (next) {
  // Only hash the password if it has been changed (or is new)
  if (!this.isModified('password')) {
    return next();
  }

  // Generate a "salt" — a random string added to the password before hashing
  // The number (10) is the "salt rounds" — higher = more secure but slower
  const salt = await bcrypt.genSalt(10);

  // Hash the password with the salt
  this.password = await bcrypt.hash(this.password, salt);

  next(); // Continue to save
});

// =============================================
// Instance Method — Compare password on login
// =============================================
// This method lets us compare the entered password with the stored hash
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Create the model from the schema
// mongoose.model('User', userSchema) creates a 'users' collection in MongoDB
const User = mongoose.model('User', userSchema);

module.exports = User;
