// =============================================
// src/pages/LoginPage.jsx
// =============================================

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Call our backend login endpoint
      const response = await api.post('/auth/login', formData);

      const { user, token } = response.data;

      // =============================================
      // 🔑 This is the key part!
      // We call login() from our AuthContext which:
      // 1. Sets user + token in React state
      // 2. Saves token to localStorage with: localStorage.setItem('token', token)
      // 3. Saves user to localStorage with: localStorage.setItem('user', JSON.stringify(user))
      // =============================================
      login(user, token);

      // After login, redirect to the todos page
      navigate('/todos');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-icon">🔐</div>
          <h1>Welcome Back!</h1>
          <p>Sign in to your TodoMERN account</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {error && <div className="alert alert-error">{error}</div>}

          <div className="form-group">
            <label htmlFor="login-email">Email Address</label>
            <input
              id="login-email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
              className="form-input"
            />
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="auth-footer">
          <p>Don&apos;t have an account? <Link to="/register" className="auth-link">Create one</Link></p>
        </div>

        {/* Beginner tip */}
        <div className="dev-tip">
          <p>💡 <strong>Dev Tip:</strong> After logging in, open DevTools (F12) → Application → Local Storage to see your JWT token!</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
