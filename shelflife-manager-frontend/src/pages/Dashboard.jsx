import React, { useContext } from 'react';
import { StateContext } from '../context/StateContext.jsx';

const Dashboard = () => {
  const { state } = useContext(StateContext);
  const { products, alerts } = state;

  const expiringSoonCount = products.filter(p => {
    const expirationDate = new Date(p.expirationDate);
    const now = new Date();
    const threeDaysFromNow = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000);
    return expirationDate > now && expirationDate <= threeDaysFromNow;
  }).length;
  const totalProducts = products.length;

  return (
    <div className="content-container">
      <h2 className="content-title">Dashboard</h2>
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <div className="card-icon">📦</div>
          <div className="card-content">
            <p className="card-label">Total Products</p>
            <p className="card-value">{totalProducts}</p>
          </div>
        </div>
        <div className="dashboard-card expiring-card">
          <div className="card-icon">⚠️</div>
          <div className="card-content">
            <p className="card-label">Expiring Soon</p>
            <p className="card-value">{expiringSoonCount}</p>
          </div>
        </div>
        <div className="dashboard-card alerts-card">
          <div className="card-icon">🔔</div>
          <div className="card-content">
            <p className="card-label">New Alerts</p>
            <p className="card-value">{alerts.length}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
