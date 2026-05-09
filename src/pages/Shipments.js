import React, { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { adminService } from '../services/adminService';
import './Shipments.css';

const Shipments = () => {
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');

  const [assignOpen, setAssignOpen] = useState(false);
  const [assignShipment, setAssignShipment] = useState(null);
  const [staff, setStaff] = useState([]);
  const [staffId, setStaffId] = useState('');
  const [assigning, setAssigning] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await adminService.listShipments({ limit: 50, search, status: status || undefined });
      setItems(data.items || []);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not load shipments.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    if (!search && !status) return items;
    const s = search.toLowerCase();
    return items.filter((sh) => {
      const matchText = !search || `${sh.trackingId} ${sh.order?.orderNumber || ''}`.toLowerCase().includes(s);
      const matchStatus = !status || sh.status === status;
      return matchText && matchStatus;
    });
  }, [items, search, status]);

  const openAssign = async (shipment) => {
    setAssignShipment(shipment);
    setAssignOpen(true);
    setStaff([]);
    setStaffId('');
    try {
      const data = await adminService.listWarehouseStaff({ limit: 100, warehouse: shipment.warehouse?._id });
      setStaff(data.items || []);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not load warehouse staff.');
    }
  };

  const doAssign = async () => {
    if (!assignShipment?._id || !staffId) return;
    setAssigning(true);
    try {
      await adminService.assignShipmentStaff(assignShipment._id, staffId);
      toast.success('Shipment assigned.');
      setAssignOpen(false);
      await load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not assign shipment.');
    } finally {
      setAssigning(false);
    }
  };

  return (
    <div className="shipments">
      <div className="page-head">
        <div>
          <h1>Shipments</h1>
          <p className="muted">Centralized warehouse ops: assignment + tracking.</p>
        </div>
        <div className="actions">
          <input className="input" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search tracking / order…" />
          <select className="select" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All statuses</option>
            <option value="assigned">Assigned</option>
            <option value="received">Received</option>
            <option value="packing">Packing</option>
            <option value="packed">Packed</option>
            <option value="picked_up">Picked up</option>
            <option value="in_transit">In transit</option>
            <option value="out_for_delivery">Out for delivery</option>
            <option value="delivered">Delivered</option>
            <option value="failed_delivery">Failed</option>
          </select>
          <button className="btn btn-small" onClick={load} type="button">Refresh</button>
        </div>
      </div>

      <div className="panel">
        {loading ? (
          <div>Loading…</div>
        ) : (
          <div className="table ship-table">
            <div className="row head">
              <div>Tracking</div>
              <div>Order</div>
              <div>Warehouse</div>
              <div>Assigned Staff</div>
              <div>Status</div>
              <div>Actions</div>
            </div>
            {filtered.map((sh) => (
              <div className="row" key={sh._id}>
                <div className="mono">{sh.trackingId}</div>
                <div className="mono">{sh.order?.orderNumber || '—'}</div>
                <div>{sh.warehouse?.code || sh.warehouse?.name || '—'}</div>
                <div>{sh.assignedStaff?.name || 'Unassigned'}</div>
                <div><span className={`badge ${sh.status}`}>{sh.status}</span></div>
                <div className="btn-row">
                  <button className="btn btn-small" type="button" onClick={() => openAssign(sh)}>Assign Staff</button>
                </div>
              </div>
            ))}
            {!filtered.length && <div className="empty">No shipments found.</div>}
          </div>
        )}
      </div>

      {assignOpen && (
        <div className="modal-backdrop" role="presentation" onClick={() => setAssignOpen(false)}>
          <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <div className="modal-title">Assign Shipment</div>
                <div className="muted small">{assignShipment?.trackingId}</div>
              </div>
              <button className="btn btn-small danger" type="button" onClick={() => setAssignOpen(false)}>Close</button>
            </div>
            <div className="modal-body">
              <label className="label">Warehouse Staff</label>
              <select className="select full" value={staffId} onChange={(e) => setStaffId(e.target.value)}>
                <option value="">Select staff…</option>
                {staff.map((s) => (
                  <option value={s._id} key={s._id}>
                    {s.name} ({s.employeeId})
                  </option>
                ))}
              </select>
              <button className="btn full" type="button" disabled={!staffId || assigning} onClick={doAssign}>
                {assigning ? 'Assigning…' : 'Assign'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Shipments;
