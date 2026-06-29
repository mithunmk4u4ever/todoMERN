// =============================================
// src/components/ProtectedRoute.jsx
// =============================================
// This component wraps routes that require authentication.
// If the user is not logged in, they get redirected to /login.
// If they ARE logged in, they see the actual page content.

import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { isLoggedIn, loading } = useAuth();

  // While we're checking localStorage (on first load), show a loading spinner
  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
      </div>
    );
  }

  // If not logged in, redirect to the login page
  // 'replace' means we replace the current history entry (so the back button works correctly)
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  // If logged in, render the actual page content
  return children;
};

export default ProtectedRoute;
