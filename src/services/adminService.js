import api from '../utils/api';

export const adminService = {
  async getDashboardSummary() {
    const { data } = await api.get('/admin/dashboard/summary');
    return data.data;
  },
  async login(payload) {
    const { data } = await api.post('/auth/admin/login', payload);
    return data.data;
  },
  async listOrders(params = {}) {
    const { data } = await api.get('/admin/orders', { params });
    return data.data;
  },
  async listVendors(params = {}) {
    const { data } = await api.get('/admin/vendors', { params });
    return data.data;
  },
  async listKycQueue(params = {}) {
    const { data } = await api.get('/admin/vendors/kyc-queue', { params });
    return data.data;
  },
  async getVendorById(id) {
    const { data } = await api.get(`/admin/vendors/${id}`);
    return data.data;
  },
  async approveVendorKyc(vendorId, payload = {}) {
    const { data } = await api.patch(`/admin/vendors/${vendorId}/kyc/approve`, payload);
    return data.data;
  },
  async rejectVendorKyc(vendorId, reason, payload = {}) {
    const { data } = await api.patch(`/admin/vendors/${vendorId}/kyc/reject`, { reason, ...payload });
    return data.data;
  },
  async listShipments(params = {}) {
    const { data } = await api.get('/admin/shipments', { params });
    return data.data;
  },
  async listWarehouses(params = {}) {
    const { data } = await api.get('/admin/warehouses', { params });
    return data.data;
  },
  async createWarehouse(payload) {
    const { data } = await api.post('/admin/warehouses', payload);
    return data.data;
  },
  async listWarehouseStaff(params = {}) {
    const { data } = await api.get('/admin/warehouse-staff', { params });
    return data.data;
  },
  async createWarehouseStaff(warehouseId, payload) {
    const { data } = await api.post(`/admin/warehouses/${warehouseId}/staff`, payload);
    return data.data;
  },
  async listNotifications(params = {}) {
    const { data } = await api.get('/notifications', { params });
    return data.data;
  },
  async listPendingProducts(params = {}) {
    const { data } = await api.get('/admin/products/pending', { params });
    return data.data;
  },
  async approveProduct(productId) {
    const { data } = await api.patch(`/admin/products/${productId}/approve`);
    return data.data?.item;
  },
  async rejectProduct(productId, note) {
    const { data } = await api.patch(`/admin/products/${productId}/reject`, { note });
    return data.data?.item;
  },
  async markNotificationRead(id) {
    await api.patch(`/notifications/${id}/read`);
  },
  async markAllNotificationsRead() {
    await api.patch('/notifications/read-all');
  }
};
