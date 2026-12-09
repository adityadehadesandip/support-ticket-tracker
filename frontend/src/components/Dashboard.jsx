export default function Dashboard({ summary, loading }) {
  const cards = [
    { label: 'Total Tickets', value: summary?.totalTickets ?? 0, tone: 'total' },
    { label: 'Open', value: summary?.openCount ?? 0, tone: 'open' },
    { label: 'In Progress', value: summary?.inProgressCount ?? 0, tone: 'in-progress' },
    { label: 'Resolved', value: summary?.resolvedCount ?? 0, tone: 'resolved' },
  ];

  return (
    <section className="dashboard-grid" aria-label="Ticket Summary Dashboard">
      {cards.map((card) => (
        <div key={card.label} className={`stat-card stat-${card.tone}`}>
          <span className="stat-label">{card.label}</span>
          <strong className="stat-value">{loading ? '…' : card.value}</strong>
        </div>
      ))}
    </section>
  );
}