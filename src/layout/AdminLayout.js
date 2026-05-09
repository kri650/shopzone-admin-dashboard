import React, { useMemo, useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { FiActivity, FiBell, FiBox, FiLogOut, FiMenu, FiPackage, FiShoppingCart, FiTruck, FiUsers, FiImage, FiPercent, FiAlertTriangle } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import './AdminLayout.css';

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const nav = useMemo(
    () => [
      { to: '/', label: 'Overview', icon: <FiActivity /> },
      { to: '/vendors', label: 'Vendors', icon: <FiUsers /> },
      { to: '/customers', label: 'Customers', icon: <FiUsers /> },
      { to: '/products', label: 'Products', icon: <FiPackage /> },
      { to: '/orders', label: 'Orders', icon: <FiShoppingCart /> },
      { to: '/shipments', label: 'Shipments', icon: <FiTruck /> },
      { to: '/warehouses', label: 'Warehouses', icon: <FiBox /> },
      { to: '/disputes', label: 'Disputes & Returns', icon: <FiAlertTriangle /> },
      { to: '/banners', label: 'Banner Ads', icon: <FiImage /> },
      { to: '/commission', label: 'Commission Splits', icon: <FiPercent /> },
      { to: '/notifications', label: 'Notifications', icon: <FiBell /> },
    ],
    []
  );

  return (
    <div className="dash-shell">
      <aside className={`dash-sidebar ${mobileOpen ? 'open' : ''}`}>
        <div className="dash-brand">
          <div className="logo">SZ</div>
          <div className="brand-text">
            <div className="name">ShopZone</div>
            <div className="sub">Admin Console</div>
          </div>
        </div>

        <nav className="dash-nav">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `dash-link ${isActive ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              <span className="icon">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="dash-user">
          <div className="meta">
            <div className="title">{user?.name || 'Admin'}</div>
            <div className="hint">{user?.email}</div>
          </div>
          <button className="btn btn-ghost" onClick={logout} type="button">
            <FiLogOut /> Logout
          </button>
        </div>
      </aside>

      <div className="dash-main">
        <header className="dash-topbar">
          <button className="btn btn-ghost mobile-menu" type="button" onClick={() => setMobileOpen((s) => !s)}>
            <FiMenu />
          </button>
          <div className="crumb">Admin</div>
          <div className="spacer" />
          <div className="pill">{user?.role || 'admin'}</div>
        </header>

        <main className="dash-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;

