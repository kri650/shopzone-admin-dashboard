import React from 'react';
import { ADMIN_ORDERS, ADMIN_USERS, ADMIN_VENDORS, fmt } from '../data/adminData';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const totalRevenue = ADMIN_ORDERS.reduce((sum, order) => sum + order.amount, 0);
  const pendingVendors = ADMIN_VENDORS.filter((vendor) => vendor.status === 'pending').length;
  const pendingOrders = ADMIN_ORDERS.filter((order) => order.status === 'pending').length;

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Revenue</h3>
          <div className="stat-value">{fmt(totalRevenue)}</div>
        </div>
        <div className="stat-card">
          <h3>Pending Vendors</h3>
          <div className="stat-value">{pendingVendors}</div>
        </div>
        <div className="stat-card">
          <h3>Pending Orders</h3>
          <div className="stat-value">{pendingOrders}</div>
        </div>
        <div className="stat-card">
          <h3>Total Admins</h3>
          <div className="stat-value">{ADMIN_USERS.length}</div>
        </div>
      </div>

      <div className="dashboard-section">
        <h2>Recent Orders</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Vendor</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {ADMIN_ORDERS.map((order) => (
              <tr key={order.orderId}>
                <td>{order.orderId}</td>
                <td>{order.customer}</td>
                <td>{order.vendor}</td>
                <td>{fmt(order.amount)}</td>
                <td>
                  <span className={`status ${order.status}`}>{order.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
