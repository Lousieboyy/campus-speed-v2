// CAMPUSPEED API Gateway integration helper.
// Set VITE_API_BASE_URL to the deployed Amazon API Gateway HTTP API base URL.
const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

function authHeaders() {
  // Replace this prototype token lookup with the Amazon Cognito ID/access token
  // once Cognito authentication is connected to the dashboard.
  const token = sessionStorage.getItem('campuspeed-cognito-token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...authHeaders(),
      ...(options.headers || {}),
    },
  });
  if (!res.ok) throw new Error(`CAMPUSPEED API request failed (${res.status})`);
  return res.status === 204 ? null : res.json();
}

export const getDashboardSummary = () => request('/dashboard/summary');
export const getViolations = () => request('/violations');
export const getViolation = (id) => request(`/violations/${encodeURIComponent(id)}`);
export const getVehicles = () => request('/vehicles');
export const getAnalytics = () => request('/analytics');
export const getCostOptimization = () => request('/cost-optimization');
export const getSystemHealth = () => request('/system-health');
export const updateSettings = (payload) => request('/settings', {
  method: 'PATCH',
  body: JSON.stringify(payload),
});
