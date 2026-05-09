import React, { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { adminService } from '../services/adminService';
import './Orders.css';

const money = (n) =>
  Number(n || 0).toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

const Orders = () => {
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const data = await adminService.listOrders({ limit: 50, search });
      setItems(data.items || []);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not load orders.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    if (!search) return items;
    const s = search.toLowerCase();
    return items.filter((o) => `${o.orderNumber} ${o.customer?.name || ''}`.toLowerCase().includes(s));
  }, [items, search]);

  return (
    <div className="orders">
      <div className="page-head">
        <div>
          <h1>Orders</h1>
          <p className="muted">All platform orders (multi-vendor automated routing).</p>
        </div>
        <div className="actions">
          <input className="input" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search order number / customer…" />
          <button className="btn btn-small" onClick={load} type="button">Refresh</button>
        </div>
      </div>

      <div className="panel">
        {loading ? (
          <div>Loading…</div>
        ) : (
          <div className="table orders-table">
            <div className="row head">
              <div>Order ID</div>
              <div>Customer</div>
              <div>Vendor(s)</div>
              <div>Product(s)</div>
              <div>Amount</div>
              <div>Status</div>
              <div>Payment</div>
              <div>Created</div>
            </div>
            {filtered.map((o) => (
              <div className="row" key={o._id}>
                <div className="mono">{o.orderNumber}</div>
                <div>
                  <div className="title">{o.customer?.name || '—'}</div>
                  <div className="muted small">{o.customer?.email}</div>
                </div>
                <div>
                  {o.vendorOrders?.map((vo, i) => (
                    <div key={i} className="vendor-tag">
                      {vo.vendor?.storeName || 'Unknown Vendor'}
                    </div>
                  ))}
                </div>
                <div className="product-list" style={{ display: 'flex', flexDirection: 'column', gap: 4, maxWidth: 220 }}>
                  {o.vendorOrders?.flatMap(vo => vo.items).map((item, i) => (
                    <div key={i} style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: 6, 
                      fontSize: '0.75rem', 
                      background: '#f8fafc', 
                      padding: '4px 8px', 
                      borderRadius: 6, 
                      border: '1px solid #e2e8f0',
                      lineHeight: '1.2'
                    }}>
                      {item.image && (
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          style={{ width: 18, height: 18, objectFit: 'cover', borderRadius: 4, flexShrink: 0 }} 
                        />
                      )}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 600, color: '#334155', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }} title={item.name}>
                          {item.name}
                        </div>
                        <div style={{ color: '#64748b', fontSize: '0.7rem' }}>
                          Qty: <span style={{ fontWeight: 700, color: '#0f172a' }}>{item.quantity}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="bold">{money(o.total)}</div>
                <div><span className={`badge ${o.status}`}>{o.status?.toUpperCase()}</span></div>
                <div><span className={`badge ${o.paymentStatus}`}>{o.paymentStatus}</span></div>
                <div className="mono small">{new Date(o.createdAt).toLocaleDateString()}</div>
              </div>
            ))}
            {!filtered.length && <div className="empty">No orders found.</div>}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
