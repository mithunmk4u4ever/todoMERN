// =============================================
// models/Todo.js — Todo Schema
// =============================================

const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema(
  {
    // The text content of the todo
    text: {
      type: String,
      required: [true, 'Todo text is required'],
      trim: true,
    },

    // Whether the todo is completed or not (defaults to false = not done)
    completed: {
      type: Boolean,
      default: false,
    },

    // Reference to the User who owns this todo
    // This links each todo to a specific user using their MongoDB _id
    // This way, users can only see THEIR OWN todos
    user: {
      type: mongoose.Schema.Types.ObjectId, // A MongoDB ObjectId
      ref: 'User',                           // References the 'User' model
      required: true,
    },
  },
  {
    // Automatically adds createdAt and updatedAt fields
    timestamps: true,
  }
);

const Todo = mongoose.model('Todo', todoSchema);

module.exports = Todo;
