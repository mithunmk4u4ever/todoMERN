// =============================================
// src/components/Navbar.jsx
// =============================================

import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();           // Clear user from state + localStorage
    navigate('/login'); // Redirect to login page
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-icon">✅</span>
        <Link to="/" className="brand-name">TodoMERN</Link>
      </div>

      <div className="navbar-menu">
        {isLoggedIn ? (
          // Show user info and logout button when logged in
          <>
            <span className="user-greeting">
              👋 Hi, <strong>{user?.name}</strong>
            </span>
            <button className="btn btn-logout" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          // Show login/register links when not logged in
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/register" className="btn btn-primary">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
