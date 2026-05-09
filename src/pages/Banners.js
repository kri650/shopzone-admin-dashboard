import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { FiImage, FiPlus, FiTrash2, FiExternalLink, FiCheck } from 'react-icons/fi';

const Banners = () => {
  const [banners, setBanners] = useState([]);
  
  const [form, setForm] = useState({
    tag: 'Limited Edition',
    title: 'Introducing the New',
    highlight: 'Sports Pro Sneakers',
    sub: 'Designed for ultimate cushioning and high performance training.',
    bg: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
    img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=380&fit=crop&auto=format',
    link: '/products'
  });

  // Gorgeous high-end preset background gradients
  const gradients = [
    { name: 'Midnight Blue', value: 'linear-gradient(135deg, #1a2744 0%, #2d4a8a 50%, #1557b0 100%)' },
    { name: 'Forest Green', value: 'linear-gradient(135deg, #1e3a1e 0%, #2d5a2d 50%, #0e6b0e 100%)' },
    { name: 'Dark Plum', value: 'linear-gradient(135deg, #3a1a2e 0%, #6b2d5a 50%, #8b1a4a 100%)' },
    { name: 'Slate Gray', value: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)' },
    { name: 'Sunset Orange', value: 'linear-gradient(135deg, #7c2d12 0%, #9a3412 50%, #ea580c 100%)' }
  ];

  useEffect(() => {
    const apiBase = process.env.REACT_APP_API_URL || 'https://backend-93wt.onrender.com/api';
    fetch(`${apiBase}/banners`)
      .then(res => res.json())
      .then(data => {
        if (data && data.success && Array.isArray(data.banners)) {
          setBanners(data.banners);
        }
      })
      .catch(err => console.error('Could not fetch banners from API:', err));
  }, []);

  const saveBannersToAPI = (updatedList) => {
    const apiBase = process.env.REACT_APP_API_URL || 'https://backend-93wt.onrender.com/api';
    fetch(`${apiBase}/banners`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ banners: updatedList })
    })
      .then(res => res.json())
      .then(data => {
        if (data && data.success) {
          toast.success('Banners updated and published on storefront!');
        } else {
          toast.error('Failed to publish banners.');
        }
      })
      .catch(err => {
        console.error('Error saving banners:', err);
        toast.error('Connection error while publishing.');
      });
  };

  const handleAddBanner = (e) => {
    e.preventDefault();
    const updated = [...banners, form];
    setBanners(updated);
    saveBannersToAPI(updated);
    setForm({
      tag: 'Special Promo',
      title: 'Amazing Deal on',
      highlight: 'Home Decor',
      sub: 'Upgrade your living space with minimal styling elements.',
      bg: gradients[0].value,
      img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&h=380&fit=crop&auto=format',
      link: '/products'
    });
  };

  const handleDeleteBanner = (index) => {
    if (banners.length <= 1) {
      toast.error('You must keep at least 1 homepage slider banner.');
      return;
    }
    const updated = banners.filter((_, i) => i !== index);
    setBanners(updated);
    saveBannersToAPI(updated);
  };

  return (
    <div style={{ padding: '4px' }}>
      <div className="page-head" style={{ marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0f172a', margin: 0 }}>Banner & Ads Manager</h1>
          <p className="muted" style={{ fontSize: '0.9rem', color: '#64748b', margin: '4px 0 0 0' }}>Configure main hero carousel sliders, promotional campaigns, and target landing categories.</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 24, flexWrap: 'wrap' }}>
        {/* LEFT: CURRENT ACTIVE SLIDES */}
        <div className="panel" style={{ background: '#fff', borderRadius: 14, padding: 20, border: '1px solid #e2e8f0' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a', marginBottom: 15 }}>Active Homepage Sliders</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {banners.map((b, index) => (
              <div key={index} style={{
                background: b.bg,
                color: '#fff',
                borderRadius: 12,
                padding: 16,
                position: 'relative',
                display: 'flex',
                justifyContent: 'space-between',
                gap: 15,
                overflow: 'hidden',
                boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
              }}>
                <div style={{ zIndex: 2, maxWidth: '65%' }}>
                  <span style={{ fontSize: '0.75rem', background: 'rgba(255,255,255,0.2)', padding: '2px 8px', borderRadius: 4, textTransform: 'uppercase', fontWeight: 'bold' }}>{b.tag}</span>
                  <h4 style={{ fontSize: '1.15rem', fontWeight: 800, margin: '8px 0 4px 0' }}>{b.title} <span style={{ color: '#f59e0b' }}>{b.highlight}</span></h4>
                  <p style={{ fontSize: '0.75rem', color: '#cbd5e1', margin: 0, lineHeight: '1.3' }}>{b.sub}</p>
                  <span style={{ fontSize: '0.7rem', color: '#93c5fd', display: 'block', marginTop: 10, fontWeight: 'bold' }}>Link: {b.link}</span>
                </div>
                <img src={b.img} alt={b.tag} style={{ width: 100, height: 80, objectFit: 'cover', borderRadius: 6, zIndex: 2, alignSelf: 'center' }} />
                
                {/* REMOVE OVERLAY ACTION */}
                <button
                  onClick={() => handleDeleteBanner(index)}
                  style={{
                    position: 'absolute',
                    right: 12,
                    top: 12,
                    background: 'rgba(239, 68, 68, 0.9)',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '50%',
                    width: 28,
                    height: 28,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 10
                  }}
                  title="Delete banner"
                >
                  <FiTrash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: ADD NEW HERO SLIDER */}
        <div className="panel" style={{ background: '#fff', borderRadius: 14, padding: 24, border: '1px solid #e2e8f0' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a', marginBottom: 6 }}>Add Hero Campaign Slide</h3>
          <p className="muted" style={{ color: '#64748b', fontSize: '0.85rem', marginBottom: 20 }}>Upload imagery, configure headline text, and choose preset canvas backgrounds.</p>

          <form onSubmit={handleAddBanner} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: 4 }}>Campaign Tag</label>
                <input type="text" className="input" required value={form.tag} onChange={e => setForm(prev => ({ ...prev, tag: e.target.value }))} style={{ width: '100%', padding: '8px 10px', border: '1px solid #cbd5e1', borderRadius: 6 }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: 4 }}>Landing Target Link</label>
                <input type="text" className="input" required value={form.link} onChange={e => setForm(prev => ({ ...prev, link: e.target.value }))} style={{ width: '100%', padding: '8px 10px', border: '1px solid #cbd5e1', borderRadius: 6 }} />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: 4 }}>Title Heading (Standard text)</label>
              <input type="text" className="input" required value={form.title} onChange={e => setForm(prev => ({ ...prev, title: e.target.value }))} style={{ width: '100%', padding: '8px 10px', border: '1px solid #cbd5e1', borderRadius: 6 }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: 4 }}>Title Highlight (Golden/Orange text)</label>
              <input type="text" className="input" required value={form.highlight} onChange={e => setForm(prev => ({ ...prev, highlight: e.target.value }))} style={{ width: '100%', padding: '8px 10px', border: '1px solid #cbd5e1', borderRadius: 6 }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: 4 }}>Subtitle/Description text</label>
              <textarea className="input" required rows={2} value={form.sub} onChange={e => setForm(prev => ({ ...prev, sub: e.target.value }))} style={{ width: '100%', padding: '8px 10px', border: '1px solid #cbd5e1', borderRadius: 6, resize: 'none' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: 4 }}>Campaign Image URL</label>
              <input type="url" className="input" required value={form.img} onChange={e => setForm(prev => ({ ...prev, img: e.target.value }))} style={{ width: '100%', padding: '8px 10px', border: '1px solid #cbd5e1', borderRadius: 6 }} />
            </div>

            {/* PRESET GRADIENTS */}
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: 6 }}>Canvas Premium Background Gradient</label>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {gradients.map((g, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setForm(prev => ({ ...prev, bg: g.value }))}
                    style={{
                      background: g.value,
                      width: 32,
                      height: 32,
                      borderRadius: 6,
                      border: form.bg === g.value ? '2px solid #000' : '1px solid #cbd5e1',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#fff'
                    }}
                    title={g.name}
                  >
                    {form.bg === g.value && <FiCheck size={14} />}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              style={{
                width: '100%',
                padding: '12px',
                background: '#4f46e5',
                color: '#fff',
                border: 'none',
                borderRadius: 8,
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                fontSize: '0.95rem',
                marginTop: 10
              }}
            >
              <FiPlus /> Add & Publish New Slide
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Banners;
