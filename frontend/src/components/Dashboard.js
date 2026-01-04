import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <div className="dashboard-actions">
          <span className="user-info">
            Welcome, <strong>{user?.name}</strong> ({user?.role})
          </span>
          <Link to="/home" className="home-link-btn">Go to Store</Link>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="welcome-card">
          <h2>Welcome to Ecommerce Platform</h2>
          <p>You are logged in as: <strong>{user?.role === 'admin' ? 'Administrator' : 'Customer'}</strong></p>
          <p>Email: {user?.email}</p>
          <div className="quick-actions">
            <Link to="/home" className="quick-action-btn">🏠 Home</Link>
            <Link to="/products" className="quick-action-btn">🛍️ Browse Products</Link>
          </div>
        </div>

        {isAdmin ? (
          <div className="admin-panel">
            <h3>Admin Features (Coming Soon)</h3>
            <div className="feature-grid">
              <div className="feature-card">Product Management</div>
              <div className="feature-card">CCTV Configuration</div>
              <div className="feature-card">Order Management</div>
              <div className="feature-card">User Management</div>
              <div className="feature-card">Analytics & Reports</div>
            </div>
          </div>
        ) : (
          <div className="customer-panel">
            <h3>Customer Features</h3>
            <div className="feature-grid">
              <Link to="/products" className="feature-card-link">
                <div className="feature-card">Browse Products</div>
              </Link>
              <Link to="/products" className="feature-card-link">
                <div className="feature-card">3D Product View</div>
              </Link>
              <div className="feature-card">Shopping Cart (Coming Soon)</div>
              <div className="feature-card">CCTV Room Visualization (Coming Soon)</div>
              <div className="feature-card">Orders & Payments (Coming Soon)</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

