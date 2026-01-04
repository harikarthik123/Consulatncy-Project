import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/home" className="navbar-logo">
          <span className="logo-icon">⚡</span>
          <span className="logo-text">TechStore</span>
        </Link>

        <div className="navbar-menu">
          <Link to="/home" className="navbar-link">Home</Link>
          <Link to="/products" className="navbar-link">Products</Link>
          {isAdmin && (
            <Link to="/admin" className="navbar-link">Admin Panel</Link>
          )}
        </div>

        <div className="navbar-user">
          {user ? (
            <>
              <span className="user-name">{user.name}</span>
              <span className="user-role">{user.role}</span>
              <button onClick={handleLogout} className="logout-btn">Logout</button>
            </>
          ) : (
            <Link to="/login" className="login-btn">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

