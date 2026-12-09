import { useEffect, useState } from 'react';
import { TICKET_STATUSES, formatDate, formatLabel } from '../api/tickets';

export default function TicketDetail({ ticket, loading, updating, onUpdateStatus }) {
  const [nextStatus, setNextStatus] = useState('');

  useEffect(() => {
    if (ticket) {
      setNextStatus(ticket.status);
    }
  }, [ticket]);

  if (loading) {
    return (
      <section className="card">
        <p className="muted-state">Loading ticket details…</p>
      </section>
    );
  }

  if (!ticket) {
    return (
      <section className="card">
        <h2>Ticket Details</h2>
        <p className="muted-state">Select a ticket from the list to view details and status history.</p>
      </section>
    );
  }

  const handleStatusSubmit = (e) => {
    e.preventDefault();
    if (nextStatus && nextStatus !== ticket.status) {
      onUpdateStatus(ticket.id, nextStatus);
    }
  };

  return (
    <section className="card">
      <div className="detail-header">
        <h2>#{ticket.id} {ticket.subject}</h2>
        <div className="badge-group">
          <span className={`badge status-${ticket.status.toLowerCase()}`}>
            {formatLabel(ticket.status)}
          </span>
          <span className={`badge priority-${ticket.priority.toLowerCase()}`}>
            {formatLabel(ticket.priority)}
          </span>
        </div>
      </div>

      <p className="detail-meta">
        Category: <strong>{formatLabel(ticket.category)}</strong> • Created:{' '}
        <strong>{formatDate(ticket.createdAt)}</strong>
      </p>

      <div className="detail-description">
        <h3>Description</h3>
        <p>{ticket.description}</p>
      </div>

      <form onSubmit={handleStatusSubmit} className="status-update-form">
        <label htmlFor="status-select">Update Status:</label>
        <select
          id="status-select"
          value={nextStatus}
          onChange={(e) => setNextStatus(e.target.value)}
        >
          {TICKET_STATUSES.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
        <button
          type="submit"
          className="btn-primary"
          disabled={updating || nextStatus === ticket.status}
        >
          {updating ? 'Saving…' : 'Save Status'}
        </button>
      </form>

      <div className="history-section">
        <h3>Status Change History</h3>
        {ticket.statusHistory.length === 0 ? (
          <p className="muted-state">No status transitions recorded yet.</p>
        ) : (
          <ul className="history-list">
            {ticket.statusHistory.map((h) => (
              <li key={h.id} className="history-item">
                <span>
                  <strong>{formatLabel(h.previousStatus)}</strong> →{' '}
                  <strong>{formatLabel(h.newStatus)}</strong>
                </span>
                <span className="history-date">{formatDate(h.changedAt)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}