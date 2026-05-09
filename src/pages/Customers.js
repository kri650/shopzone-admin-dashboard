import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { FiUsers, FiLock, FiUnlock, FiSearch, FiDollarSign, FiShoppingCart } from 'react-icons/fi';

const money = (n) =>
  Number(n || 0).toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

const Customers = () => {
  const [search, setSearch] = useState('');
  const [users, setUsers] = useState([
    { id: 'usr-1', name: 'Arjun Reddy', email: 'arjun@example.com', orders: 8, spent: 34500, status: 'active', registered: '2026-01-15' },
    { id: 'usr-2', name: 'Preeti Deshmukh', email: 'preeti@example.com', orders: 12, spent: 45200, status: 'active', registered: '2026-02-10' },
    { id: 'usr-3', name: 'Nikhil Kulkarni', email: 'nikhil@example.com', orders: 3, spent: 8900, status: 'active', registered: '2026-03-01' },
    { id: 'usr-4', name: 'Simran Jeet', email: 'simran@example.com', orders: 5, spent: 12400, status: 'blocked', registered: '2025-12-18' },
    { id: 'usr-5', name: 'Rahul Kapoor', email: 'rahul@example.com', orders: 0, spent: 0, status: 'active', registered: '2026-04-20' },
  ]);

  const toggleStatus = (id) => {
    setUsers(prev => prev.map(u => {
      if (u.id === id) {
        const nextStatus = u.status === 'active' ? 'blocked' : 'active';
        toast.success(`User "${u.name}" has been ${nextStatus.toUpperCase()} successfully.`);
        return { ...u, status: nextStatus };
      }
      return u;
    }));
  };

  const filtered = users.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || 
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: '4px' }}>
      <div className="page-head" style={{ marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0f172a', margin: 0 }}>Customer Management</h1>
          <p className="muted" style={{ fontSize: '0.9rem', color: '#64748b', margin: '4px 0 0 0' }}>Review shopper profiles, track global consumer spending, and manage security locks.</p>
        </div>
      </div>

      {/* METRIC OVERVIEW */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }} className="cards">
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#64748b' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Total Consumers</span>
            <FiUsers style={{ fontSize: '1.25rem', color: '#3b82f6' }} />
          </div>
          <strong style={{ display: 'block', fontSize: '1.8rem', color: '#0f172a', marginTop: 8 }}>{users.length} registered</strong>
        </div>
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#64748b' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Accumulated Orders</span>
            <FiShoppingCart style={{ fontSize: '1.25rem', color: '#10b981' }} />
          </div>
          <strong style={{ display: 'block', fontSize: '1.8rem', color: '#0f172a', marginTop: 8 }}>
            {users.reduce((acc, u) => acc + u.orders, 0)} completed
          </strong>
        </div>
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#64748b' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Total Shopper Spend</span>
            <FiDollarSign style={{ fontSize: '1.25rem', color: '#4f46e5' }} />
          </div>
          <strong style={{ display: 'block', fontSize: '1.8rem', color: '#0f172a', marginTop: 8 }}>
            {money(users.reduce((acc, u) => acc + u.spent, 0))}
          </strong>
        </div>
      </div>

      {/* CUSTOMER DIRECTORY */}
      <div className="panel" style={{ background: '#fff', borderRadius: 14, padding: 24, border: '1px solid #e2e8f0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 15, marginBottom: 20 }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a', margin: 0 }}>Shopper Directory</h3>
          <div style={{ position: 'relative', maxWidth: 300, width: '100%' }}>
            <FiSearch style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
            <input
              type="text"
              placeholder="Search shoppers by name/email..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ width: '100%', padding: '8px 12px 8px 36px', border: '1px solid #cbd5e1', borderRadius: 8, fontSize: '0.9rem' }}
            />
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #cbd5e1', color: '#64748b' }}>
                <th style={{ padding: '12px 10px' }}>Customer Profile</th>
                <th style={{ padding: '12px 10px' }}>Joined Date</th>
                <th style={{ padding: '12px 10px' }}>Orders Placed</th>
                <th style={{ padding: '12px 10px' }}>Total Spent</th>
                <th style={{ padding: '12px 10px' }}>Status</th>
                <th style={{ padding: '12px 10px', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(user => (
                <tr key={user.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '14px 10px' }}>
                    <strong style={{ display: 'block', color: '#334155' }}>{user.name}</strong>
                    <span style={{ fontSize: '0.8rem', color: '#64748b' }}>{user.email}</span>
                  </td>
                  <td style={{ padding: '14px 10px', color: '#64748b' }}>
                    {new Date(user.registered).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                  </td>
                  <td style={{ padding: '14px 10px', fontWeight: 600 }}>{user.orders} orders</td>
                  <td style={{ padding: '14px 10px', fontWeight: 700, color: '#0f172a' }}>{money(user.spent)}</td>
                  <td style={{ padding: '14px 10px' }}>
                    <span style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      padding: '3px 8px',
                      borderRadius: 12,
                      background: user.status === 'active' ? '#d1fae5' : '#fee2e2',
                      color: user.status === 'active' ? '#065f46' : '#991b1b',
                      textTransform: 'uppercase'
                    }}>
                      {user.status}
                    </span>
                  </td>
                  <td style={{ padding: '14px 10px', textAlign: 'right' }}>
                    <button
                      onClick={() => toggleStatus(user.id)}
                      style={{
                        padding: '6px 12px',
                        background: user.status === 'active' ? '#fee2e2' : '#f1f5f9',
                        color: user.status === 'active' ? '#991b1b' : '#334155',
                        border: '1px solid',
                        borderColor: user.status === 'active' ? '#fecaca' : '#cbd5e1',
                        borderRadius: 6,
                        fontWeight: 600,
                        fontSize: '0.8rem',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6
                      }}
                    >
                      {user.status === 'active' ? (
                        <>
                          <FiLock /> Block
                        </>
                      ) : (
                        <>
                          <FiUnlock /> Unblock
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '30px 0', color: '#64748b' }}>
                    No shoppers found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Customers;
