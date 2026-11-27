import { api } from './api.js';

export async function login(email, password) {
  const { data } = await api('/auth/login', { method: 'POST', body: { email, password } });
  localStorage.setItem('token', data.token);
  localStorage.setItem('user', JSON.stringify(data.user));
  return data.user;
}

export async function register(name, email, password, phone) {
  const { data } = await api('/auth/register', { method: 'POST', body: { name, email, password, phone } });
  localStorage.setItem('token', data.token);
  localStorage.setItem('user', JSON.stringify(data.user));
  return data.user;
}

export const logout = () => {
  localStorage.clear();
  location.href = '/frontend/pages/login.html';
};

export const getUser = () => JSON.parse(localStorage.getItem('user') || 'null');
export const getToken = () => localStorage.getItem('token');
export const isAdmin = () => { const u = getUser(); return u && u.role === 'admin'; };

export function requireAuth() {
  const user = getUser();
  if (!user || !getToken()) {
    location.href = '/frontend/pages/login.html';
    return false;
  }
  return true;
}

export function requireAdmin() {
  if (!requireAuth()) return false;
  if (!isAdmin()) {
    location.href = '/frontend/index.html';
    return false;
  }
  return true;
}
