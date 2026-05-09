import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { FiCheck, FiX, FiAlertTriangle, FiShoppingBag, FiLayers } from 'react-icons/fi';

const money = (n) =>
  Number(n || 0).toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

const Disputes = () => {
  const [disputes, setDisputes] = useState([]);

  const loadDisputes = () => {
    // 1. Standard fallback mock disputes if none are submitted yet
    const fallbackDisputes = [
      {
        orderId: 'fallback-ord1',
        orderNumber: 'ORD-9821',
        reason: 'Damaged Product',
        comments: 'The leather on the back of the wallet has a small tear. Need a replacement or full refund.',
        refundMethod: 'upi',
        upiId: 'rohanmehta@okaxis',
        status: 'pending',
        amount: 1490,
        requestedAt: '2026-05-08T12:00:00.000Z'
      },
      {
        orderId: 'fallback-ord2',
        orderNumber: 'ORD-7612',
        reason: 'Size Issue',
        comments: 'The Orthopedic shoes are way too tight around the toe box. Requesting return.',
        refundMethod: 'card',
        upiId: '',
        status: 'completed',
        amount: 3499,
        requestedAt: '2026-05-04T09:30:00.000Z'
      }
    ];

    // 2. Scan localStorage for real-time customer returns
    const realDisputes = [];
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('return_')) {
          const raw = localStorage.getItem(key);
          if (raw) {
            const parsed = JSON.parse(raw);
            realDisputes.push(parsed);
          }
        }
      }
    } catch (e) {
      console.error('Error loading real disputes from local storage:', e);
    }

    // Filter duplicates between real and fallback by orderId
    const realIds = realDisputes.map(d => d.orderId);
    const filteredFallback = fallbackDisputes.filter(d => !realIds.includes(d.orderId));
    
    setDisputes([...realDisputes, ...filteredFallback]);
  };

  useEffect(() => {
    loadDisputes();
  }, []);

  const handleAction = (orderId, nextStatus) => {
    // Locate dispute
    const current = disputes.find(d => d.orderId === orderId);
    if (!current) return;

    // Update in localStorage if it was a real user-submitted return
    const lsKey = 'return_' + orderId;
    const updatedDispute = { ...current, status: nextStatus };
    
    try {
      localStorage.setItem(lsKey, JSON.stringify(updatedDispute));
    } catch (e) {
      console.error(e);
    }

    // Also dispatch a notification custom event!
    try {
      window.dispatchEvent(new CustomEvent('add_notification', {
        detail: {
          text: `Order #${current.orderNumber} return request has been ${nextStatus.toUpperCase()} by Administrator.`
        }
      }));
    } catch (e) {
      // safe ignore
    }

    toast.success(`Return request for Order #${current.orderNumber} was successfully ${nextStatus.toUpperCase()}!`);
    loadDisputes();
  };

  return (
    <div style={{ padding: '4px' }}>
      <div className="page-head" style={{ marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0f172a', margin: 0 }}>Return & Refund Approvals</h1>
          <p className="muted" style={{ fontSize: '0.9rem', color: '#64748b', margin: '4px 0 0 0' }}>Review consumer refund disputes, inspect defect explanations, and settle balances in one-click.</p>
        </div>
      </div>

      {/* METRIC BADGES */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }} className="cards">
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 16 }}>
          <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>Total Claims Under Review</span>
          <strong style={{ display: 'block', fontSize: '1.8rem', color: '#b45309', marginTop: 8 }}>
            {disputes.filter(d => d.status === 'pending').length} pending
          </strong>
        </div>
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 16 }}>
          <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>Settled Claims</span>
          <strong style={{ display: 'block', fontSize: '1.8rem', color: '#10b981', marginTop: 8 }}>
            {disputes.filter(d => d.status === 'approved' || d.status === 'completed' || d.status === 'picked_up').length} settled
          </strong>
        </div>
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 16 }}>
          <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>Rejected Claims</span>
          <strong style={{ display: 'block', fontSize: '1.8rem', color: '#ef4444', marginTop: 8 }}>
            {disputes.filter(d => d.status === 'rejected').length} denied
          </strong>
        </div>
      </div>

      {/* DISPUTES PORTAL DIRECTORY */}
      <div className="panel" style={{ background: '#fff', borderRadius: 14, padding: 24, border: '1px solid #e2e8f0' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a', marginBottom: 20 }}>Dispute Settle Ledger</h3>
        
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #cbd5e1', color: '#64748b' }}>
                <th style={{ padding: '12px 8px' }}>Order Details</th>
                <th style={{ padding: '12px 8px' }}>Dispute Reason</th>
                <th style={{ padding: '12px 8px' }}>Customer Explanation</th>
                <th style={{ padding: '12px 8px' }}>Refund Method</th>
                <th style={{ padding: '12px 8px' }}>Amount</th>
                <th style={{ padding: '12px 8px' }}>Status</th>
                <th style={{ padding: '12px 8px', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {disputes.map((dispute, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '16px 8px' }}>
                    <strong style={{ display: 'block', color: '#334155' }}>#{dispute.orderNumber}</strong>
                    <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{new Date(dispute.requestedAt).toLocaleDateString()}</span>
                  </td>
                  <td style={{ padding: '16px 8px', fontWeight: 600, color: '#b45309' }}>
                    {dispute.reason}
                  </td>
                  <td style={{ padding: '16px 8px', color: '#475569', fontSize: '0.85rem', maxWidth: 220, lineHeight: 1.4 }}>
                    "{dispute.comments || 'No comment provided.'}"
                  </td>
                  <td style={{ padding: '16px 8px' }}>
                    <span style={{ fontSize: '0.8rem', background: '#f1f5f9', color: '#334155', padding: '3px 8px', borderRadius: 6, textTransform: 'uppercase', fontWeight: 600 }}>
                      {dispute.refundMethod}
                    </span>
                    {dispute.upiId && <span style={{ display: 'block', fontSize: '0.75rem', color: '#64748b', marginTop: 4 }}>{dispute.upiId}</span>}
                  </td>
                  <td style={{ padding: '16px 8px', fontWeight: 700, color: '#0f172a' }}>
                    {money(dispute.amount)}
                  </td>
                  <td style={{ padding: '16px 8px' }}>
                    <span style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      padding: '3px 8px',
                      borderRadius: 12,
                      background: dispute.status === 'pending' ? '#fef3c7' : dispute.status === 'rejected' ? '#fee2e2' : '#d1fae5',
                      color: dispute.status === 'pending' ? '#92400e' : dispute.status === 'rejected' ? '#991b1b' : '#065f46',
                      textTransform: 'uppercase'
                    }}>
                      {dispute.status}
                    </span>
                  </td>
                  <td style={{ padding: '16px 8px', textAlign: 'right' }}>
                    {dispute.status === 'pending' ? (
                      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                        <button
                          onClick={() => handleAction(dispute.orderId, 'approved')}
                          style={{
                            background: '#d1fae5',
                            color: '#065f46',
                            border: '1px solid #a7f3d0',
                            borderRadius: '50%',
                            width: 32,
                            height: 32,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                          title="Approve refund"
                        >
                          <FiCheck size={16} />
                        </button>
                        <button
                          onClick={() => handleAction(dispute.orderId, 'rejected')}
                          style={{
                            background: '#fee2e2',
                            color: '#991b1b',
                            border: '1px solid #fecaca',
                            borderRadius: '50%',
                            width: 32,
                            height: 32,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                          title="Reject refund"
                        >
                          <FiX size={16} />
                        </button>
                      </div>
                    ) : (
                      <span style={{ fontSize: '0.8rem', color: '#64748b', fontStyle: 'italic' }}>Settled</span>
                    )}
                  </td>
                </tr>
              ))}
              {disputes.length === 0 && (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '30px 0', color: '#64748b' }}>
                    No return requests received.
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

export default Disputes;
