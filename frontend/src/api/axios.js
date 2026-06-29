// =============================================
// src/api/axios.js — Axios HTTP Client Setup
// =============================================
// Instead of writing the base URL in every API call, we create
// a pre-configured axios instance that:
// 1. Always uses the correct backend base URL
// 2. Automatically attaches the JWT token from localStorage to every request

import axios from 'axios';

// Create an axios instance with the backend base URL
const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Our Express backend URL
});

// =============================================
// Request Interceptor
// =============================================
// This runs BEFORE every request is sent.
// It reads the JWT token from localStorage and adds it to the headers.
api.interceptors.request.use(
  (config) => {
    // Get the token from localStorage
    // Remember: when the user logs in, we store the token like:
    // localStorage.setItem('token', 'eyJhbGc...')
    const token = localStorage.getItem('token');

    // If a token exists, add it to the Authorization header
    // The format is: "Bearer <token>"
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config; // Return the modified config
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
