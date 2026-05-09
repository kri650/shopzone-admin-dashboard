import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { FiPercent, FiSettings, FiSliders, FiSave, FiAlertCircle } from 'react-icons/fi';

const Commission = () => {
  const [fees, setFees] = useState({
    Electronics: 8,
    Fashion: 15,
    HomeKitchen: 12,
    Beauty: 10,
    Groceries: 5,
    Books: 10,
    Sports: 12
  });

  const [globalFee, setGlobalFee] = useState(10);
  const [minPayout, setMinPayout] = useState(1000);
  const [processingFee, setProcessingFee] = useState(2.5);
  const [saving, setSaving] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast.success('Platform commission and fee configurations updated successfully!');
    }, 1200);
  };

  const handleReset = () => {
    setFees({
      Electronics: 8,
      Fashion: 15,
      HomeKitchen: 12,
      Beauty: 10,
      Groceries: 5,
      Books: 10,
      Sports: 12
    });
    setGlobalFee(10);
    setProcessingFee(2.5);
    setMinPayout(1000);
    toast.success('Restored platform default fee settings.');
  };

  return (
    <div style={{ padding: '4px' }}>
      <div className="page-head" style={{ marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0f172a', margin: 0 }}>Commission & Platform Fees</h1>
          <p className="muted" style={{ fontSize: '0.9rem', color: '#64748b', margin: '4px 0 0 0' }}>Configure global merchant commission tiers, payment gateways surcharge splits, and category platform fee ratios.</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 24, flexWrap: 'wrap' }}>
        {/* LEFT CARD: CATEGORY SLIDERS */}
        <div className="panel" style={{ background: '#fff', borderRadius: 14, padding: 24, border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <FiSliders style={{ fontSize: '1.25rem', color: '#4f46e5' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a', margin: 0 }}>Category Commission Splits</h3>
          </div>

          <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {Object.keys(fees).map((cat) => (
              <div key={cat} style={{ borderBottom: '1px solid #f1f5f9', paddingBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <strong style={{ fontSize: '0.9rem', color: '#334155', textTransform: 'capitalize' }}>
                    {cat.replace('Kitchen', ' & Kitchen')} Category Fee
                  </strong>
                  <span style={{ fontSize: '0.9rem', fontWeight: 700, background: '#e0e7ff', color: '#4338ca', padding: '2px 8px', borderRadius: 4 }}>
                    {fees[cat]}% cut
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: '0.8rem', color: '#64748b' }}>2%</span>
                  <input
                    type="range"
                    min="2"
                    max="25"
                    value={fees[cat]}
                    onChange={(e) => setFees(prev => ({ ...prev, [cat]: parseInt(e.target.value) }))}
                    style={{ flex: 1, accentColor: '#4f46e5', cursor: 'pointer' }}
                  />
                  <span style={{ fontSize: '0.8rem', color: '#64748b' }}>25%</span>
                </div>
              </div>
            ))}

            <div style={{ display: 'flex', gap: 12, marginTop: 10 }}>
              <button
                type="submit"
                disabled={saving}
                style={{
                  flex: 1,
                  padding: '10px 16px',
                  background: '#4f46e5',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 6,
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  fontSize: '0.9rem'
                }}
              >
                <FiSave /> {saving ? 'Saving Fees...' : 'Save Splits'}
              </button>
              <button
                type="button"
                onClick={handleReset}
                style={{
                  padding: '10px 16px',
                  background: '#f1f5f9',
                  color: '#334155',
                  border: '1px solid #cbd5e1',
                  borderRadius: 6,
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontSize: '0.9rem'
                }}
              >
                Restore Defaults
              </button>
            </div>
          </form>
        </div>

        {/* RIGHT CARD: GLOBAL SETTINGS */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div className="panel" style={{ background: '#fff', borderRadius: 14, padding: 24, border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <FiSettings style={{ fontSize: '1.25rem', color: '#3b82f6' }} />
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a', margin: 0 }}>Global Payout Configurations</h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#475569', marginBottom: 6 }}>Default Base Commission (%)</label>
                <input
                  type="number"
                  value={globalFee}
                  onChange={e => setGlobalFee(parseInt(e.target.value) || 0)}
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #cbd5e1', borderRadius: 6, fontSize: '0.9rem' }}
                />
                <span style={{ fontSize: '0.75rem', color: '#64748b', marginTop: 4, display: 'block' }}>Applied as baseline percentage if category rules are not matching.</span>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#475569', marginBottom: 6 }}>Gateway Processing Surcharge (%)</label>
                <input
                  type="number"
                  step="0.1"
                  value={processingFee}
                  onChange={e => setProcessingFee(parseFloat(e.target.value) || 0)}
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #cbd5e1', borderRadius: 6, fontSize: '0.9rem' }}
                />
                <span style={{ fontSize: '0.75rem', color: '#64748b', marginTop: 4, display: 'block' }}>Gateway deduction fee to balance server overhead costs.</span>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#475569', marginBottom: 6 }}>Minimum Merchant Payout Threshold (₹)</label>
                <input
                  type="number"
                  value={minPayout}
                  onChange={e => setMinPayout(parseInt(e.target.value) || 0)}
                  style={{ width: '100%', padding: '8px 12px', border: '1px solid #cbd5e1', borderRadius: 6, fontSize: '0.9rem' }}
                />
                <span style={{ fontSize: '0.75rem', color: '#64748b', marginTop: 4, display: 'block' }}>Minimum threshold for manual/automated payout withdrawal.</span>
              </div>
            </div>
          </div>

          {/* COMMISSION ADVISORY PANEL */}
          <div className="panel" style={{ background: '#eff6ff', borderRadius: 14, padding: 20, border: '1px solid #bfdbfe', display: 'flex', gap: 12 }}>
            <FiAlertCircle style={{ color: '#2563eb', fontSize: '1.5rem', flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong style={{ fontSize: '0.85rem', color: '#1e3a8a', display: 'block' }}>Category Rule Matching:</strong>
              <p style={{ fontSize: '0.8rem', color: '#1e40af', margin: '4px 0 0 0', lineHeight: '1.4' }}>
                All percentages are automatically subtracted on transaction success states. Platform payouts display estimated net revenues after factoring in the designated category commission cuts.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Commission;
