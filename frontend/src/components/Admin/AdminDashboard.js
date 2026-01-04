import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../Navbar';
import ProductManagement from './ProductManagement';
import OrderManagement from './OrderManagement';
import UserManagement from './UserManagement';
import Analytics from './Analytics';
import CCTVConfig from './CCTVConfig';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('analytics');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const tabs = [
    { id: 'analytics', label: '📊 Analytics', icon: '📊' },
    { id: 'products', label: '📦 Products', icon: '📦' },
    { id: 'orders', label: '🛒 Orders', icon: '🛒' },
    { id: 'users', label: '👥 Users', icon: '👥' },
    { id: 'cctv', label: '📹 CCTV Config', icon: '📹' }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'analytics':
        return <Analytics />;
      case 'products':
        return <ProductManagement />;
      case 'orders':
        return <OrderManagement />;
      case 'users':
        return <UserManagement />;
      case 'cctv':
        return <CCTVConfig />;
      default:
        return <Analytics />;
    }
  };

  return (
    <div className="admin-dashboard">
      <Navbar />
      <div className="admin-container">
        <div className="admin-sidebar">
          <div className="admin-header">
            <h2>Admin Panel</h2>
            <p>Welcome, {user?.name}</p>
          </div>
          
          <nav className="admin-nav">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`admin-nav-item ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="nav-icon">{tab.icon}</span>
                <span className="nav-label">{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="admin-content">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

