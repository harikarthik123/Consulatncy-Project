import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Analytics.css';

const Analytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_API_URL}/api/admin/analytics`);
      if (response.data.success) {
        setAnalytics(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading analytics...</div>;
  }

  if (!analytics) {
    return <div className="error">Error loading analytics</div>;
  }

  const formatCurrency = (amount) => {
    return `₹${amount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
  };

  return (
    <div className="analytics-container">
      <h1 className="page-title">Analytics & Reports</h1>

      {/* Summary Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-info">
            <h3>Total Sales</h3>
            <p className="stat-value">{formatCurrency(analytics.totalSales)}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🛒</div>
          <div className="stat-info">
            <h3>Total Orders</h3>
            <p className="stat-value">{analytics.totalOrders}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-info">
            <h3>Total Customers</h3>
            <p className="stat-value">{analytics.totalCustomers}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-info">
            <h3>Total Products</h3>
            <p className="stat-value">{analytics.totalProducts}</p>
          </div>
        </div>
      </div>

      {/* Orders by Status */}
      <div className="chart-section">
        <h2>Orders by Status</h2>
        <div className="status-grid">
          {analytics.ordersByStatus?.map((status, idx) => (
            <div key={idx} className="status-card">
              <span className="status-label">{status._id}</span>
              <span className="status-count">{status.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Top Products */}
      <div className="chart-section">
        <h2>Most Purchased Products</h2>
        <div className="table-container">
          <table className="analytics-table">
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Category</th>
                <th>Quantity Sold</th>
                <th>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {analytics.topProducts?.map((product, idx) => (
                <tr key={idx}>
                  <td>{product.productName}</td>
                  <td>{product.category}</td>
                  <td>{product.totalQuantity}</td>
                  <td>{formatCurrency(product.totalRevenue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Revenue by Month */}
      <div className="chart-section">
        <h2>Revenue Trend (Last 6 Months)</h2>
        <div className="revenue-chart">
          {analytics.revenueByMonth?.map((month, idx) => (
            <div key={idx} className="revenue-bar">
              <div 
                className="bar-fill"
                style={{ 
                  height: `${(month.revenue / Math.max(...analytics.revenueByMonth.map(m => m.revenue))) * 100}%` 
                }}
              />
              <div className="bar-label">
                <span>{month._id.month}/{month._id.year}</span>
                <span className="bar-value">{formatCurrency(month.revenue)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Analytics;

