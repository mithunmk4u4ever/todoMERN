// =============================================
// src/components/TodoItem.jsx
// =============================================
// A single todo item with toggle complete and delete actions

import { useState } from 'react';
import api from '../api/axios';

const TodoItem = ({ todo, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [loading, setLoading] = useState(false);

  // Toggle the completed status (true ↔ false)
  const handleToggle = async () => {
    try {
      setLoading(true);
      // Send a PUT request to update the 'completed' field
      const response = await api.put(`/todos/${todo._id}`, {
        completed: !todo.completed,
      });
      onUpdate(response.data); // Update the parent component's state
    } catch (error) {
      console.error('Error toggling todo:', error);
    } finally {
      setLoading(false);
    }
  };

  // Save edited text
  const handleEdit = async () => {
    if (editText.trim() === '') return;
    try {
      setLoading(true);
      const response = await api.put(`/todos/${todo._id}`, {
        text: editText,
      });
      onUpdate(response.data);
      setIsEditing(false);
    } catch (error) {
      console.error('Error editing todo:', error);
    } finally {
      setLoading(false);
    }
  };

  // Delete the todo
  const handleDelete = async () => {
    try {
      setLoading(true);
      await api.delete(`/todos/${todo._id}`);
      onDelete(todo._id); // Notify parent to remove from list
    } catch (error) {
      console.error('Error deleting todo:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''} ${loading ? 'todo-loading' : ''}`}>
      {/* Checkbox to toggle completion */}
      <button
        className={`todo-checkbox ${todo.completed ? 'checked' : ''}`}
        onClick={handleToggle}
        disabled={loading}
        title={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
      >
        {todo.completed ? '✓' : ''}
      </button>

      {/* Todo text or edit input */}
      {isEditing ? (
        <div className="todo-edit-form">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleEdit()}
            className="todo-edit-input"
            autoFocus
          />
          <button className="btn btn-save" onClick={handleEdit} disabled={loading}>Save</button>
          <button className="btn btn-cancel" onClick={() => { setIsEditing(false); setEditText(todo.text); }}>
            Cancel
          </button>
        </div>
      ) : (
        <span className="todo-text">{todo.text}</span>
      )}

      {/* Action buttons */}
      {!isEditing && (
        <div className="todo-actions">
          <button
            className="btn-icon btn-edit"
            onClick={() => setIsEditing(true)}
            disabled={loading}
            title="Edit todo"
          >
            ✏️
          </button>
          <button
            className="btn-icon btn-delete"
            onClick={handleDelete}
            disabled={loading}
            title="Delete todo"
          >
            🗑️
          </button>
        </div>
      )}
    </div>
  );
};

export default TodoItem;
