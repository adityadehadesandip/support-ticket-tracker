const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const fieldMsg = data?.errors ? Object.values(data.errors).join(', ') : '';
    const message = fieldMsg || data?.message || `Request failed (${res.status})`;
    throw new Error(message);
  }
  return data;
}

export const TICKET_STATUSES = [
  { value: 'OPEN', label: 'Open' },
  { value: 'IN_PROGRESS', label: 'In Progress' },
  { value: 'RESOLVED', label: 'Resolved' },
];

export const TICKET_PRIORITIES = [
  { value: 'LOW', label: 'Low' },
  { value: 'MEDIUM', label: 'Medium' },
  { value: 'HIGH', label: 'High' },
  { value: 'URGENT', label: 'Urgent' },
];

export const TICKET_CATEGORIES = [
  { value: 'TECHNICAL', label: 'Technical' },
  { value: 'BILLING', label: 'Billing' },
  { value: 'ACCOUNT', label: 'Account' },
  { value: 'GENERAL', label: 'General' },
];

export function formatLabel(value) {
  return value ? value.replace('_', ' ').toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()) : '';
}

export function formatDate(iso) {
  return iso ? new Date(iso).toLocaleString() : '—';
}

export function fetchTickets({ status, category, priority } = {}) {
  const params = new URLSearchParams();
  if (status) params.set('status', status);
  if (category) params.set('category', category);
  if (priority) params.set('priority', priority);
  const query = params.toString() ? `?${params.toString()}` : '';
  return request(`/tickets${query}`);
}

export function fetchDashboard() {
  return request('/tickets/dashboard');
}

export function fetchTicketDetail(id) {
  return request(`/tickets/${id}`);
}

export function createTicket(payload) {
  return request('/tickets', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateTicketStatus(id, status) {
  return request(`/tickets/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}