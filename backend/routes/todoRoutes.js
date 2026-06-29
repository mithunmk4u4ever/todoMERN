// =============================================
// routes/todoRoutes.js — Todo CRUD Operations
// =============================================
// ALL routes here are PROTECTED — they require a valid JWT token.
// We use the `protect` middleware to enforce this.

const express = require('express');
const Todo = require('../models/Todo');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Apply the `protect` middleware to ALL routes in this file
// This means every request to /api/todos must have a valid token
router.use(protect);

// =============================================
// GET /api/todos — Get all todos for logged-in user
// =============================================
router.get('/', async (req, res) => {
  try {
    // req.user is set by the protect middleware (it's the logged-in user)
    // Find all todos where the 'user' field matches the logged-in user's ID
    const todos = await Todo.find({ user: req.user._id }).sort({ createdAt: -1 });
    // .sort({ createdAt: -1 }) → newest first

    res.json(todos);
  } catch (error) {
    console.error('Get todos error:', error.message);
    res.status(500).json({ message: 'Server error fetching todos' });
  }
});

// =============================================
// POST /api/todos — Create a new todo
// =============================================
router.post('/', async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || text.trim() === '') {
      return res.status(400).json({ message: 'Todo text cannot be empty' });
    }

    // Create the todo and associate it with the logged-in user
    const todo = await Todo.create({
      text,
      user: req.user._id, // Link this todo to the current user
    });

    res.status(201).json(todo);
  } catch (error) {
    console.error('Create todo error:', error.message);
    res.status(500).json({ message: 'Server error creating todo' });
  }
});

// =============================================
// PUT /api/todos/:id — Update a todo (toggle or edit text)
// =============================================
router.put('/:id', async (req, res) => {
  try {
    // Find the todo by ID
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }

    // Security check: Make sure this todo belongs to the logged-in user
    // We compare the todo's user ID to the logged-in user's ID
    if (todo.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this todo' });
    }

    // Update the fields if they are provided in the request body
    // If text is provided, update it; otherwise keep the old value
    todo.text = req.body.text !== undefined ? req.body.text : todo.text;
    // If completed is provided, update it; otherwise keep the old value
    todo.completed = req.body.completed !== undefined ? req.body.completed : todo.completed;

    // Save the updated todo to the database
    const updatedTodo = await todo.save();

    res.json(updatedTodo);
  } catch (error) {
    console.error('Update todo error:', error.message);
    res.status(500).json({ message: 'Server error updating todo' });
  }
});

// =============================================
// DELETE /api/todos/:id — Delete a todo
// =============================================
router.delete('/:id', async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }

    // Security check: Only the owner can delete their todo
    if (todo.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this todo' });
    }

    await Todo.deleteOne({ _id: req.params.id });

    res.json({ message: 'Todo deleted successfully' });
  } catch (error) {
    console.error('Delete todo error:', error.message);
    res.status(500).json({ message: 'Server error deleting todo' });
  }
});

module.exports = router;
