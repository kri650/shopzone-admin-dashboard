import React, { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { adminService } from '../services/adminService';
import './Products.css';

const money = (n) =>
  Number(n || 0).toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

const statusMeta = (status) => {
  const key = String(status || '').toLowerCase();
  const map = {
    pending_review: { label: 'Pending Review', tone: 'pending' },
    active: { label: 'Active', tone: 'active' },
    rejected: { label: 'Rejected', tone: 'rejected' },
    draft: { label: 'Draft', tone: 'draft' },
    inactive: { label: 'Inactive', tone: 'inactive' },
    out_of_stock: { label: 'Out of Stock', tone: 'out_of_stock' },
  };
  return map[key] || { label: key || '—', tone: 'draft' };
};

const Products = () => {
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);

  const viewProduct = (p) => {
    setActive(p);
    setOpen(true);
  };

  const closeModal = () => {
    setOpen(false);
    setActive(null);
  };

   const load = async () => {
     setLoading(true);
     try {
       const data = await adminService.listPendingProducts({ limit: 50 });
       setItems(Array.isArray(data) ? data : (data.items || []));
     } catch (err) {
       toast.error(err.response?.data?.message || 'Could not load pending products.');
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
     return items.filter((p) => {
       const vendorName = p.vendor?.storeName || '';
       return p.name.toLowerCase().includes(s) || vendorName.toLowerCase().includes(s);
     });
   }, [items, search]);

  const approve = async (id) => {
    try {
      await adminService.approveProduct(id);
      toast.success('Product approved.');
      await load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not approve product.');
    }
  };

  const reject = async (id) => {
    const note = window.prompt('Enter rejection note (visible to vendor):');
    if (!note) return;
    try {
      await adminService.rejectProduct(id, note);
      toast.success('Product rejected.');
      await load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not reject product.');
    }
  };

  return (
    <div className="products">
      <div className="page-head">
        <div>
          <h1>Product Moderation</h1>
          <p className="muted">Approve vendor listings before they go live.</p>
        </div>
        <div className="actions">
          <input className="input" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search product / vendor…" />
          <button className="btn btn-small" onClick={load} type="button">Refresh</button>
        </div>
      </div>

      <div className="panel">
        {loading ? (
          <div>Loading…</div>
        ) : (
          <div className="table prod-table">
            <div className="row head">
              <div>Product</div>
              <div>Vendor</div>
              <div>Price</div>
              <div>Stock</div>
              <div>Status</div>
              <div>Actions</div>
            </div>
            {filtered.map((p) => (
              <div className="row" key={p._id}>
                <div>
                  <div className="title">{p.name}</div>
                  <div className="muted small">{p.category?.name || '—'}</div>
                </div>
                <div>{p.vendor?.storeName || '—'}</div>
                <div>{money(p.price)}</div>
                <div>{p.stock}</div>
                <div>
                  {(() => {
                    const meta = statusMeta(p.status);
                    return <span className={`badge badge-${meta.tone}`}>{meta.label}</span>;
                  })()}
                </div>
                <div className="btn-row">
                  <button className="btn btn-small" type="button" onClick={() => viewProduct(p)}>View</button>
                  <button className="btn btn-small" type="button" onClick={() => approve(p._id)}>Approve</button>
                  <button className="btn btn-small danger" type="button" onClick={() => reject(p._id)}>Reject</button>
                </div>
              </div>
            ))}
            {!filtered.length && <div className="empty">No pending products.</div>}
          </div>
        )}
      </div>

      {open && active && (
        <div className="modal-backdrop" role="presentation" onClick={closeModal}>
          <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h2>Product Details</h2>
              <button className="btn-close" type="button" onClick={closeModal}>&times;</button>
            </div>
            <div className="modal-body">
              <section>
                <h3>Overview</h3>
                <div className="kv">
                  <div><span className="k">Name</span><span className="v">{active.name || '—'}</span></div>
                  <div><span className="k">Vendor</span><span className="v">{active.vendor?.storeName || '—'}</span></div>
                  <div><span className="k">Category</span><span className="v">{active.category?.name || '—'}</span></div>
                  <div><span className="k">Listing page</span><span className="v">{active.listingPage || '—'}</span></div>
                  <div><span className="k">Price</span><span className="v">{money(active.price)}</span></div>
                  <div><span className="k">MRP</span><span className="v">{active.mrp ? money(active.mrp) : '—'}</span></div>
                  <div><span className="k">GST</span><span className="v">{active.gst ?? '—'}</span></div>
                  <div><span className="k">Stock</span><span className="v">{active.stock ?? '—'}</span></div>
                  <div><span className="k">Status</span><span className="v">{active.status || '—'}</span></div>
                </div>
              </section>

              <section>
                <h3>Description</h3>
                <p className="long">{active.description || '—'}</p>
              </section>

              {Array.isArray(active.images) && active.images.length > 0 && (
                <section>
                  <h3>Images</h3>
                  <div className="img-grid">
                    {active.images.map((img, idx) => (
                      <a key={idx} className="img" href={img.url || img} target="_blank" rel="noreferrer">
                        <img alt="product" src={img.url || img} />
                      </a>
                    ))}
                  </div>
                </section>
              )}

              {Array.isArray(active.highlights) && active.highlights.length > 0 && (
                <section>
                  <h3>Highlights</h3>
                  <ul className="list">
                    {active.highlights.map((h, idx) => (
                      <li key={idx}>{h}</li>
                    ))}
                  </ul>
                </section>
              )}

              {Array.isArray(active.tags) && active.tags.length > 0 && (
                <section>
                  <h3>Tags</h3>
                  <div className="chips">
                    {active.tags.map((t, idx) => (
                      <span className="chip" key={idx}>{t}</span>
                    ))}
                  </div>
                </section>
              )}

              {Array.isArray(active.variants) && active.variants.length > 0 && (
                <section>
                  <h3>Variants</h3>
                  <div className="table mini">
                    <div className="row head">
                      <div>Size</div>
                      <div>Color</div>
                      <div>Price</div>
                      <div>Stock</div>
                      <div>SKU</div>
                    </div>
                    {active.variants.map((v, idx) => (
                      <div className="row" key={idx}>
                        <div>{v.size || '—'}</div>
                        <div>{v.color || '—'}</div>
                        <div>{v.price ? money(v.price) : '—'}</div>
                        <div>{v.stock ?? '—'}</div>
                        <div className="mono">{v.sku || '—'}</div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

               {active.categoryData && Object.keys(active.categoryData || {}).length > 0 && (
                 <section>
                   <h3>Category-specific fields</h3>
                   <div className="category-fields">
                     {Object.entries(active.categoryData).map(([key, value]) => (
                       <div className="field" key={key}>
                         <span className="label">{key.replace(/_/g, ' ')}:</span>
                         <span className="value">
                           {typeof value === 'object' ? JSON.stringify(value) : value}
                         </span>
                       </div>
                     ))}
                   </div>
                 </section>
               )}

              <section>
                <h3>Delivery & Returns</h3>
                <div className="kv">
                  <div><span className="k">Delivery days</span><span className="v">{active.deliveryDays ?? '—'}</span></div>
                  <div><span className="k">Free delivery</span><span className="v">{String(Boolean(active.freeDelivery))}</span></div>
                  <div><span className="k">COD available</span><span className="v">{String(active.codAvailable !== false)}</span></div>
                  <div><span className="k">Return days</span><span className="v">{active.returnDays ?? '—'}</span></div>
                  <div><span className="k">Return policy</span><span className="v">{active.returnPolicy || '—'}</span></div>
                </div>
              </section>
            </div>
            <div className="modal-foot">
              <button className="btn btn-small" type="button" onClick={() => approve(active._id)}>Approve</button>
              <button className="btn btn-small danger" type="button" onClick={() => reject(active._id)}>Reject</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;

