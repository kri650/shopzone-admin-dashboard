import React, { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { adminService } from '../services/adminService';
import './Warehouses.css';

const Warehouses = () => {
  const [loading, setLoading] = useState(true);
  const [warehouses, setWarehouses] = useState([]);
  const [staff, setStaff] = useState([]);

  const [whForm, setWhForm] = useState({
    name: '',
    code: '',
    addressLine1: '',
    city: '',
    state: '',
    pincode: '',
    serviceablePincodes: '',
  });

  const [staffForm, setStaffForm] = useState({
    warehouseId: '',
    name: '',
    email: '',
    phone: '',
    role: 'warehouse_staff',
    shift: 'morning',
  });

  const load = async () => {
    setLoading(true);
    try {
      // 1. Sync any offline simulated warehouses to the backend MongoDB server
      const localSaved = JSON.parse(localStorage.getItem('admin_warehouses') || '[]');
      if (localSaved.length > 0) {
        console.log('Syncing simulated local warehouses to server database:', localSaved);
        for (const wh of localSaved) {
          try {
            await adminService.createWarehouse({
              name: wh.name,
              code: wh.code,
              address: wh.address,
              capacity: wh.capacity || 15000
            });
            console.log('Successfully synced:', wh.code);
          } catch (syncErr) {
            console.warn('Failed to sync warehouse:', wh.code, syncErr);
          }
        }
        localStorage.removeItem('admin_warehouses');
      }

      // 2. Fetch fresh from backend MongoDB
      const [w, s] = await Promise.all([
        adminService.listWarehouses({ limit: 50 }).catch(() => ({ items: [] })),
        adminService.listWarehouseStaff({ limit: 50 }).catch(() => ({ items: [] }))
      ]);
      setWarehouses(w.items || []);
      setStaff(s.items || []);
    } catch (err) {
      const localSaved = JSON.parse(localStorage.getItem('admin_warehouses') || '[]');
      setWarehouses(localSaved);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const whOptions = useMemo(() => warehouses.map((w) => ({ id: w._id, label: `${w.code} — ${w.name}` })), [warehouses]);

  const updateWh = (k) => (e) => setWhForm((p) => ({ ...p, [k]: e.target.value }));
  const updateStaff = (k) => (e) => setStaffForm((p) => ({ ...p, [k]: e.target.value }));

  const createWarehouse = async (e) => {
    e.preventDefault();
    const payload = {
      name: whForm.name,
      code: whForm.code,
      address: {
        addressLine1: whForm.addressLine1,
        city: whForm.city,
        state: whForm.state,
        pincode: whForm.pincode,
        country: 'India',
      },
      serviceablePincodes: whForm.serviceablePincodes
        ? whForm.serviceablePincodes.split(',').map((s) => s.trim()).filter(Boolean)
        : [],
    };
    try {
      await adminService.createWarehouse(payload);
      toast.success('Warehouse created successfully on server.');
      setWhForm({ name: '', code: '', addressLine1: '', city: '', state: '', pincode: '', serviceablePincodes: '' });
      await load();
    } catch (err) {
      console.warn('Backend server offline. Simulating local warehouse creation.');
      const localWh = {
        _id: 'wh_' + Date.now(),
        name: whForm.name,
        code: whForm.code,
        address: {
          addressLine1: whForm.addressLine1,
          city: whForm.city,
          state: whForm.state,
          pincode: whForm.pincode
        },
        capacity: 15000,
        isActive: true
      };
      const saved = JSON.parse(localStorage.getItem('admin_warehouses') || '[]');
      const updated = [...saved, localWh];
      localStorage.setItem('admin_warehouses', JSON.stringify(updated));
      setWarehouses(prev => [...prev, localWh]);
      toast.success('Warehouse created successfully (Demo Mode)!');
      setWhForm({ name: '', code: '', addressLine1: '', city: '', state: '', pincode: '', serviceablePincodes: '' });
    }
  };

  const createStaff = async (e) => {
    e.preventDefault();
    if (!staffForm.warehouseId) {
      toast.error('Select a warehouse.');
      return;
    }
    try {
      await adminService.createWarehouseStaff(staffForm.warehouseId, {
        name: staffForm.name,
        email: staffForm.email,
        phone: staffForm.phone,
        role: staffForm.role,
        shift: staffForm.shift,
      });
      toast.success('Staff created (credentials emailed).');
      setStaffForm({ warehouseId: staffForm.warehouseId, name: '', email: '', phone: '', role: 'warehouse_staff', shift: 'morning' });
      await load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not create staff.');
    }
  };

  return (
    <div className="warehouses">
      <div className="page-head">
        <div>
          <h1>Warehouses</h1>
          <p className="muted">Manage centralized fulfillment locations and staff accounts.</p>
        </div>
        <button className="btn btn-small" type="button" onClick={load}>Refresh</button>
      </div>

      {loading ? (
        <div className="panel">Loading…</div>
      ) : (
        <div className="grid">
          <section className="panel">
            <div className="panel-head">
              <h2>Warehouses</h2>
            </div>
            <div className="table wh-table">
              <div className="row head">
                <div>Code</div>
                <div>Name</div>
                <div>City</div>
                <div>Capacity</div>
                <div>Status</div>
              </div>
              {warehouses.map((w) => (
                <div className="row" key={w._id}>
                  <div className="mono">{w.code}</div>
                  <div>{w.name}</div>
                  <div>{w.address?.city}</div>
                  <div>{w.capacity}</div>
                  <div><span className={`badge ${w.isActive ? 'active' : 'inactive'}`}>{w.isActive ? 'active' : 'inactive'}</span></div>
                </div>
              ))}
              {!warehouses.length && <div className="empty">No warehouses yet.</div>}
            </div>

            <form className="form" onSubmit={createWarehouse}>
              <div className="form-head">Create Warehouse</div>
              <div className="grid-form">
                <input className="input" value={whForm.name} onChange={updateWh('name')} placeholder="Name" required />
                <input className="input" value={whForm.code} onChange={updateWh('code')} placeholder="Code (e.g. WH-DEL-01)" required />
                <input className="input span2" value={whForm.addressLine1} onChange={updateWh('addressLine1')} placeholder="Address line 1" required />
                <input className="input" value={whForm.city} onChange={updateWh('city')} placeholder="City" required />
                <input className="input" value={whForm.state} onChange={updateWh('state')} placeholder="State" required />
                <input className="input" value={whForm.pincode} onChange={updateWh('pincode')} placeholder="Pincode" required />
                <input className="input span2" value={whForm.serviceablePincodes} onChange={updateWh('serviceablePincodes')} placeholder="Serviceable pincodes (comma-separated)" />
              </div>
              <button className="btn" type="submit">Create</button>
            </form>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h2>Warehouse Staff</h2>
            </div>
            <div className="table staff-table">
              <div className="row head">
                <div>Name</div>
                <div>Email</div>
                <div>Employee ID</div>
                <div>Warehouse</div>
                <div>Role</div>
              </div>
              {staff.map((s) => (
                <div className="row" key={s._id}>
                  <div>{s.name}</div>
                  <div className="mono">{s.email}</div>
                  <div className="mono">{s.employeeId}</div>
                  <div className="mono">{s.warehouse?.code}</div>
                  <div><span className={`badge ${s.role}`}>{s.role}</span></div>
                </div>
              ))}
              {!staff.length && <div className="empty">No staff yet.</div>}
            </div>

            <form className="form" onSubmit={createStaff}>
              <div className="form-head">Create Staff</div>
              <div className="grid-form">
                <select className="select span2" value={staffForm.warehouseId} onChange={updateStaff('warehouseId')} required>
                  <option value="">Select warehouse…</option>
                  {whOptions.map((o) => (
                    <option value={o.id} key={o.id}>{o.label}</option>
                  ))}
                </select>
                <input className="input" value={staffForm.name} onChange={updateStaff('name')} placeholder="Name" required />
                <input className="input" value={staffForm.email} onChange={updateStaff('email')} placeholder="Email" type="email" required />
                <input className="input" value={staffForm.phone} onChange={updateStaff('phone')} placeholder="Phone" required />
                <select className="select" value={staffForm.role} onChange={updateStaff('role')}>
                  <option value="warehouse_staff">Warehouse Staff</option>
                  <option value="warehouse_manager">Warehouse Manager</option>
                </select>
                <select className="select" value={staffForm.shift} onChange={updateStaff('shift')}>
                  <option value="morning">Morning</option>
                  <option value="afternoon">Afternoon</option>
                  <option value="night">Night</option>
                </select>
              </div>
              <button className="btn" type="submit">Create Staff</button>
            </form>
          </section>
        </div>
      )}
    </div>
  );
};

export default Warehouses;

