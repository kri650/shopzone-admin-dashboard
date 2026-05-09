export const fmt = (value) => {
  if (typeof value !== 'number') return value;
  return value.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
};

export const ADMIN_USERS = [
  { _id: 'admin1', name: 'Site Admin', email: 'admin@shopzone.local', role: 'admin' }
];

export const ADMIN_VENDORS = [
  { _id: 'av1', storeName: 'Sony India', email: 'vendor@sony.in', status: 'approved', kyc: 'approved' },
  { _id: 'av3', storeName: 'Beauty Hub', email: 'admin@beautyhub.in', status: 'pending', kyc: 'pending' },
  { _id: 'av7', storeName: 'Smart Home', email: 'contact@smarthome.in', status: 'pending', kyc: 'pending' }
];

export const ADMIN_ORDERS = [
  { orderId: 'ORD-1001', customer: 'Priya Sharma', vendor: 'Sony India', amount: 21588, status: 'delivered' },
  { orderId: 'ORD-1004', customer: 'Vikram Patel', vendor: 'Kitchen World', amount: 5499, status: 'pending' },
  { orderId: 'ORD-1008', customer: 'Arjun Reddy', vendor: 'Samsung India', amount: 79999, status: 'processing' },
  { orderId: 'ORD-1010', customer: 'Rohan Mehta', vendor: 'Dell Store', amount: 31998, status: 'shipped' }
];
