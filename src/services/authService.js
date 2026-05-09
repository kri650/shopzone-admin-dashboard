import api from '../utils/api';

export const authService = {
  async login(payload) {
    const { data } = await api.post('/auth/admin/login', payload);
    return data.data;
  },
  async me() {
  const { data } = await api.get('/auth/admin/me');
  return data.data.admin;
  },
  async logout() {
    await api.post('/auth/admin/logout');
  },
  async forgotPassword(email) {
    const { data } = await api.post('/auth/admin/forgot-password', { email });
    return data;
  },
  async resetPassword(token, password) {
    const { data } = await api.patch(`/auth/admin/reset-password/${token}`, { password });
    return data.data;
  },
  async updatePassword(currentPassword, newPassword) {
    const { data } = await api.patch('/auth/admin/update-password', { currentPassword, newPassword });
    return data.data;
  }
};
