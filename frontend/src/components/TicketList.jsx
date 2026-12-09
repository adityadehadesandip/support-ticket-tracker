import {
  TICKET_CATEGORIES,
  TICKET_PRIORITIES,
  TICKET_STATUSES,
  formatDate,
  formatLabel,
} from '../api/tickets';

export default function TicketList({
  tickets,
  filters,
  onFilterChange,
  onResetFilters,
  selectedId,
  onSelect,
  loading,
}) {
  return (
    <section className="card">
      <div className="section-header">
        <h2>Tickets</h2>
        <button type="button" className="btn-link" onClick={onResetFilters}>
          Reset Filters
        </button>
      </div>

      <div className="filters-bar">
        <select
          aria-label="Filter by status"
          value={filters.status}
          onChange={(e) => onFilterChange('status', e.target.value)}
        >
          <option value="">All Statuses</option>
          {TICKET_STATUSES.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>

        <select
          aria-label="Filter by category"
          value={filters.category}
          onChange={(e) => onFilterChange('category', e.target.value)}
        >
          <option value="">All Categories</option>
          {TICKET_CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>{c.label}</option>
          ))}
        </select>

        <select
          aria-label="Filter by priority"
          value={filters.priority}
          onChange={(e) => onFilterChange('priority', e.target.value)}
        >
          <option value="">All Priorities</option>
          {TICKET_PRIORITIES.map((p) => (
            <option key={p.value} value={p.value}>{p.label}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="muted-state">Loading tickets…</p>
      ) : tickets.length === 0 ? (
        <p className="muted-state">No tickets found matching the selected filters.</p>
      ) : (
        <ul className="ticket-list">
          {tickets.map((t) => (
            <li
              key={t.id}
              className={`ticket-item ${selectedId === t.id ? 'selected' : ''}`}
              onClick={() => onSelect(t.id)}
            >
              <div className="ticket-item-top">
                <span className="ticket-subject">#{t.id} {t.subject}</span>
                <span className={`badge status-${t.status.toLowerCase()}`}>
                  {formatLabel(t.status)}
                </span>
              </div>
              <div className="ticket-item-meta">
                <span>{formatLabel(t.category)}</span>
                <span className={`badge priority-${t.priority.toLowerCase()}`}>
                  {formatLabel(t.priority)}
                </span>
                <span className="ticket-date">{formatDate(t.createdAt)}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}