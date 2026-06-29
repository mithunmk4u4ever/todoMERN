// =============================================
// src/App.jsx — Application Router
// =============================================
// This file sets up all the routes (pages) for our app.
// BrowserRouter manages the URL.
// Routes defines the mapping of URL paths to components.

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import TodoPage from './pages/TodoPage';

function App() {
  return (
    // AuthProvider wraps the entire app so all components can access auth state
    <AuthProvider>
      <Router>
        {/* Navbar appears on every page */}
        <Navbar />

        <main className="main-content">
          <Routes>
            {/* Public routes — anyone can access */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected route — only logged-in users can access */}
            <Route
              path="/todos"
              element={
                <ProtectedRoute>
                  <TodoPage />
                </ProtectedRoute>
              }
            />

            {/* Default redirect: visiting "/" goes to "/todos" */}
            <Route path="/" element={<Navigate to="/todos" replace />} />

            {/* Catch-all: any unknown URL goes to "/todos" */}
            <Route path="*" element={<Navigate to="/todos" replace />} />
          </Routes>
        </main>
      </Router>
    </AuthProvider>
  );
}

export default App;
