// =============================================
// src/context/AuthContext.jsx — Global Auth State
// =============================================
// React Context lets us share data (like the logged-in user) across
// all components without having to pass props manually through every level.
//
// Think of it like a "global store" for authentication state.

import { createContext, useState, useContext, useEffect } from 'react';

// Step 1: Create the context
// This is like creating an empty "container" that we'll fill with data
const AuthContext = createContext(null);

// Step 2: Create the Provider component
// The Provider wraps our entire app and makes the auth state available everywhere
export const AuthProvider = ({ children }) => {
  // State: the currently logged-in user's info (name, email, _id)
  const [user, setUser] = useState(null);

  // State: the JWT token string
  const [token, setToken] = useState(null);

  // State: loading state to avoid flickering on page refresh
  const [loading, setLoading] = useState(true);

  // =============================================
  // On App Load — Check if user is already logged in
  // =============================================
  // When the app first loads, we check localStorage for a saved token.
  // If found, we restore the user's session automatically.
  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');

    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser)); // Parse the JSON string back to an object
    }

    setLoading(false); // Done checking localStorage
  }, []);

  // =============================================
  // Login Function
  // =============================================
  // Called after a successful login API response
  const login = (userData, jwtToken) => {
    // Save to React state (makes it available in components)
    setUser(userData);
    setToken(jwtToken);

    // Save to localStorage (persists across page refreshes)
    // localStorage can only store strings, so we JSON.stringify the user object
    localStorage.setItem('token', jwtToken);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  // =============================================
  // Logout Function
  // =============================================
  const logout = () => {
    // Clear React state
    setUser(null);
    setToken(null);

    // Remove from localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  // The value object holds everything we want to share with the rest of the app
  const value = {
    user,     // The logged-in user object (or null if not logged in)
    token,    // The JWT token string
    login,    // Function to call after successful login
    logout,   // Function to call when logging out
    loading,  // True while checking localStorage on first load
    isLoggedIn: !!user, // A convenient boolean: true if user is not null
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Step 3: Create a custom hook for easy access
// Instead of writing: const { user } = useContext(AuthContext)
// We can write:       const { user } = useAuth()
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
