import { API_URL } from './config.js';

export async function api(path, { method = 'GET', body, isForm = false } = {}) {
  const token = localStorage.getItem('token');
  const headers = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;
  if (body && !isForm) headers['Content-Type'] = 'application/json';

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
  });

  const data = await res.json().catch(() => ({}));

  if (res.status === 401) {
    localStorage.clear();
    if (!location.pathname.endsWith('login.html')) location.href = '/frontend/pages/login.html';
  }

  if (!res.ok) throw new Error(data.message || 'Something went wrong');
  return data;
}
