import React, { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { adminService } from '../services/adminService';
import './Vendors.css';

const Vendors = () => {
  const [tab, setTab] = useState('kyc');
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);
  const [fetching, setFetching] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = tab === 'kyc' ? await adminService.listKycQueue({ search, limit: 50 }) : await adminService.listVendors({ search, limit: 50 });
      setItems(data.items || []);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not load vendors.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [tab]);

  const filtered = useMemo(() => {
    if (!search) return items;
    const s = search.toLowerCase();
    return items.filter((v) => `${v.storeName} ${v.email} ${v.name}`.toLowerCase().includes(s));
  }, [items, search]);

  const viewVendor = async (id) => {
    setFetching(true);
    try {
      const data = await adminService.getVendorById(id);
      setActive(data.item);
      setOpen(true);
    } catch (err) {
      toast.error('Could not fetch vendor details.');
    } finally {
      setFetching(false);
    }
  };

  const approve = async (vendorId) => {
    const ok = window.confirm('Approve this vendor KYC? This will activate the vendor account.');
    if (!ok) return;
    try {
      await adminService.approveVendorKyc(vendorId);
      toast.success('KYC approved.');
      setOpen(false);
      await load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not approve KYC.');
    }
  };

  const reject = async (vendorId) => {
    const reason = window.prompt('Enter rejection reason (will be sent to vendor):');
    if (!reason) return;
    try {
      await adminService.rejectVendorKyc(vendorId, reason);
      toast.success('KYC rejected.');
      setOpen(false);
      await load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not reject KYC.');
    }
  };

  return (
    <div className="vendors">
      <div className="page-head">
        <div>
          <h1>Vendors</h1>
          <p className="muted">Approve/reject KYC and monitor vendor onboarding.</p>
        </div>
        <div className="actions">
          <input className="input" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search store / email / owner…" />
          <button className="btn btn-small" onClick={load} type="button">Refresh</button>
        </div>
      </div>

      <div className="tabs">
        <button className={`tab ${tab === 'kyc' ? 'active' : ''}`} onClick={() => setTab('kyc')} type="button">KYC Queue</button>
        <button className={`tab ${tab === 'all' ? 'active' : ''}`} onClick={() => setTab('all')} type="button">All Vendors</button>
      </div>

      <div className="panel">
        {loading ? (
          <div>Loading…</div>
        ) : (
          <div className="table vendors-table">
            <div className="row head">
              <div>Store</div>
              <div>Email</div>
              <div>Account</div>
              <div>KYC</div>
              <div>Actions</div>
            </div>
            {filtered.map((v) => (
              <div className="row" key={v._id}>
                <div>
                  <div className="title">{v.storeName || '—'}</div>
                  <div className="muted small">{v.name || '—'}</div>
                </div>
                <div className="mono">{v.email}</div>
                <div><span className={`badge ${v.accountStatus}`}>{v.accountStatus}</span></div>
                <div><span className={`badge ${v.kyc?.status}`}>{v.kyc?.status}</span></div>
                <div className="btn-row">
                  <button className="btn btn-small" onClick={() => viewVendor(v._id)} type="button">View Documents</button>
                </div>
              </div>
            ))}
            {!filtered.length && <div className="empty">No vendors found.</div>}
          </div>
        )}
      </div>

      {open && active && (
        <div className="modal-backdrop" onClick={() => setOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h2>KYC Review: {active.storeName}</h2>
              <button className="btn-close" onClick={() => setOpen(false)}>&times;</button>
            </div>
            <div className="modal-body">
              <section>
                <h3>Business Details</h3>
                <div className="details-grid">
                  <div><strong>Legal Name:</strong> {active.kyc?.businessName || active.name}</div>
                  <div><strong>Store Name:</strong> {active.storeName}</div>
                  <div><strong>Owner Name:</strong> {active.name}</div>
                  <div><strong>Business Type:</strong> {active.kyc?.businessType?.replace('_', ' ').toUpperCase()}</div>
                  <div><strong>GST:</strong> {active.kyc?.gstNumber || 'N/A'}</div>
                  <div><strong>PAN:</strong> {active.kyc?.panNumber || 'N/A'}</div>
                </div>
                {active.kyc?.businessAddress && (
                  <div className="address-block">
                    <strong>Address:</strong> {active.kyc.businessAddress.addressLine1}, {active.kyc.businessAddress.city}, {active.kyc.businessAddress.state} - {active.kyc.businessAddress.pincode}
                  </div>
                )}
              </section>

              <section>
                <h3>Bank Details</h3>
                <div className="details-grid">
                  <div><strong>Holder:</strong> {active.kyc?.bankDetails?.accountHolderName || 'N/A'}</div>
                  <div><strong>A/C No:</strong> {active.kyc?.bankDetails?.accountNumber || 'N/A'}</div>
                  <div><strong>IFSC:</strong> {active.kyc?.bankDetails?.ifscCode || 'N/A'}</div>
                  <div><strong>Bank:</strong> {active.kyc?.bankDetails?.bankName || 'N/A'}</div>
                </div>
              </section>

              <section className="docs">
                <h3>Uploaded Documents</h3>
                <div className="doc-links">
                  {active.kyc?.documents?.gstCertificate?.url ? (
                    <a href={active.kyc.documents.gstCertificate.url} target="_blank" rel="noreferrer" className="doc-link">GST Certificate</a>
                  ) : <span>No GST Doc</span>}
                  
                  {active.kyc?.documents?.panCard?.url ? (
                    <a href={active.kyc.documents.panCard.url} target="_blank" rel="noreferrer" className="doc-link">PAN Card</a>
                  ) : <span>No PAN Doc</span>}
                  
                  {active.kyc?.documents?.aadharFront?.url ? (
                    <a href={active.kyc.documents.aadharFront.url} target="_blank" rel="noreferrer" className="doc-link">Aadhar Front</a>
                  ) : <span>No Aadhar Front</span>}

                  {active.kyc?.documents?.cancelledCheque?.url ? (
                    <a href={active.kyc.documents.cancelledCheque.url} target="_blank" rel="noreferrer" className="doc-link">Cancelled Cheque</a>
                  ) : <span>No Cheque Doc</span>}
                </div>
              </section>
            </div>
            <div className="modal-foot">
              <button className="btn btn-danger" onClick={() => reject(active._id)}>Reject KYC</button>
              <button className="btn btn-primary" onClick={() => approve(active._id)}>Approve KYC</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Vendors;
