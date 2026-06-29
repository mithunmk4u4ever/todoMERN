// =============================================
// src/pages/TodoPage.jsx — Main Todo Dashboard
// =============================================

import { useState, useEffect } from 'react';
import api from '../api/axios';
import TodoItem from '../components/TodoItem';
import { useAuth } from '../context/AuthContext';

const TodoPage = () => {
  const { user } = useAuth();

  const [todos, setTodos] = useState([]);
  const [newTodoText, setNewTodoText] = useState('');
  const [loading, setLoading] = useState(true);
  const [addingTodo, setAddingTodo] = useState(false);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all'); // 'all', 'active', 'completed'

  // =============================================
  // Fetch todos when the component mounts
  // =============================================
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        // The axios interceptor automatically adds the Authorization header
        // So this request is automatically authenticated!
        const response = await api.get('/todos');
        setTodos(response.data);
      } catch (err) {
        setError('Failed to load todos. Please refresh the page.');
        console.error('Fetch todos error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTodos();
  }, []);

  // =============================================
  // Add a new todo
  // =============================================
  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (!newTodoText.trim()) return;

    setAddingTodo(true);
    try {
      const response = await api.post('/todos', { text: newTodoText });
      // Add the new todo to the beginning of the list
      setTodos([response.data, ...todos]);
      setNewTodoText(''); // Clear the input
    } catch (err) {
      setError('Failed to add todo. Please try again.');
    } finally {
      setAddingTodo(false);
    }
  };

  // =============================================
  // Update a todo (called from TodoItem)
  // =============================================
  const handleUpdate = (updatedTodo) => {
    setTodos(todos.map((todo) =>
      todo._id === updatedTodo._id ? updatedTodo : todo
    ));
  };

  // =============================================
  // Delete a todo (called from TodoItem)
  // =============================================
  const handleDelete = (deletedId) => {
    setTodos(todos.filter((todo) => todo._id !== deletedId));
  };

  // =============================================
  // Filter todos based on selected filter
  // =============================================
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true; // 'all'
  });

  // Stats
  const completedCount = todos.filter((t) => t.completed).length;
  const activeCount = todos.filter((t) => !t.completed).length;

  return (
    <div className="todo-page">
      <div className="todo-container">
        {/* Header */}
        <div className="todo-header">
          <h1 className="todo-title">My Tasks</h1>
          <p className="todo-subtitle">
            Welcome back, <strong>{user?.name}</strong>! You have{' '}
            <span className="highlight">{activeCount}</span> task{activeCount !== 1 ? 's' : ''} remaining.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="stats-row">
          <div className="stat-card">
            <span className="stat-number">{todos.length}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-card stat-active">
            <span className="stat-number">{activeCount}</span>
            <span className="stat-label">Active</span>
          </div>
          <div className="stat-card stat-done">
            <span className="stat-number">{completedCount}</span>
            <span className="stat-label">Done</span>
          </div>
        </div>

        {/* Add Todo Form */}
        <form className="add-todo-form" onSubmit={handleAddTodo}>
          <input
            type="text"
            id="new-todo-input"
            placeholder="What needs to be done? ✍️"
            value={newTodoText}
            onChange={(e) => setNewTodoText(e.target.value)}
            className="add-todo-input"
            disabled={addingTodo}
          />
          <button
            type="submit"
            className="btn btn-primary btn-add"
            disabled={addingTodo || !newTodoText.trim()}
          >
            {addingTodo ? '...' : '+ Add'}
          </button>
        </form>

        {/* Error message */}
        {error && <div className="alert alert-error">{error}</div>}

        {/* Filter Tabs */}
        <div className="filter-tabs">
          {['all', 'active', 'completed'].map((f) => (
            <button
              key={f}
              className={`filter-tab ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Todo List */}
        <div className="todo-list">
          {loading ? (
            <div className="todo-empty">
              <div className="spinner"></div>
              <p>Loading your tasks...</p>
            </div>
          ) : filteredTodos.length === 0 ? (
            <div className="todo-empty">
              <div className="empty-icon">
                {filter === 'completed' ? '🎉' : filter === 'active' ? '✅' : '📝'}
              </div>
              <p>
                {filter === 'completed'
                  ? 'No completed tasks yet.'
                  : filter === 'active'
                  ? 'No active tasks! All done 🎉'
                  : 'No tasks yet. Add one above!'}
              </p>
            </div>
          ) : (
            filteredTodos.map((todo) => (
              <TodoItem
                key={todo._id}
                todo={todo}
                onUpdate={handleUpdate}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default TodoPage;
