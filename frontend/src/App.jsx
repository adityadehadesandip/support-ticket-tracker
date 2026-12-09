import { useCallback, useEffect, useState } from 'react';
import {
  createTicket,
  fetchDashboard,
  fetchTicketDetail,
  fetchTickets,
  updateTicketStatus,
} from './api/tickets';
import Dashboard from './components/Dashboard';
import TicketDetail from './components/TicketDetail';
import TicketForm from './components/TicketForm';
import TicketList from './components/TicketList';
import './App.css';

const EMPTY_FILTERS = { status: '', category: '', priority: '' };

export default function App() {
  const [dashboard, setDashboard] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [selectedId, setSelectedId] = useState(null);
  const [selectedDetail, setSelectedDetail] = useState(null);

  const [loadingList, setLoadingList] = useState(true);
  const [loadingDashboard, setLoadingDashboard] = useState(true);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const loadDashboard = useCallback(async () => {
    setLoadingDashboard(true);
    try {
      const data = await fetchDashboard();
      setDashboard(data);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    } finally {
      setLoadingDashboard(false);
    }
  }, []);

  const loadTickets = useCallback(async (activeFilters) => {
    setLoadingList(true);
    try {
      const data = await fetchTickets(activeFilters);
      setTickets(data);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    } finally {
      setLoadingList(false);
    }
  }, []);

  const loadTicketDetail = useCallback(async (id) => {
    if (!id) return;
    setLoadingDetail(true);
    try {
      const data = await fetchTicketDetail(id);
      setSelectedDetail(data);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
      setSelectedDetail(null);
    } finally {
      setLoadingDetail(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  useEffect(() => {
    loadTickets(filters);
  }, [filters, loadTickets]);

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleResetFilters = () => {
    setFilters(EMPTY_FILTERS);
  };

  const handleSelectTicket = (id) => {
    setSelectedId(id);
    setFeedback({ type: '', message: '' });
    loadTicketDetail(id);
  };

  const handleCreateTicket = async (payload) => {
    setSubmitting(true);
    setFeedback({ type: '', message: '' });
    try {
      const created = await createTicket(payload);
      setFeedback({ type: 'success', message: `Ticket #${created.id} created successfully.` });
      await Promise.all([loadDashboard(), loadTickets(filters)]);
      setSelectedId(created.id);
      await loadTicketDetail(created.id);
      return true;
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateStatus = async (id, newStatus) => {
    setUpdatingStatus(true);
    setFeedback({ type: '', message: '' });
    try {
      const updated = await updateTicketStatus(id, newStatus);
      setSelectedDetail(updated);
      setFeedback({ type: 'success', message: `Ticket #${id} status updated.` });
      await Promise.all([loadDashboard(), loadTickets(filters)]);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
    } finally {
      setUpdatingStatus(false);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Support Ticket Tracker</h1>
        <p>Report issues, track resolution progress, and audit status transitions.</p>
      </header>

      {feedback.message && (
        <div className={`alert alert-${feedback.type}`} role="status">
          {feedback.message}
        </div>
      )}

      <Dashboard summary={dashboard} loading={loadingDashboard} />

      <main className="main-layout">
        <div className="left-column">
          <TicketForm onSubmit={handleCreateTicket} submitting={submitting} />
          <TicketList
            tickets={tickets}
            filters={filters}
            onFilterChange={handleFilterChange}
            onResetFilters={handleResetFilters}
            selectedId={selectedId}
            onSelect={handleSelectTicket}
            loading={loadingList}
          />
        </div>
        <div className="right-column">
          <TicketDetail
            ticket={selectedDetail}
            loading={loadingDetail}
            updating={updatingStatus}
            onUpdateStatus={handleUpdateStatus}
          />
        </div>
      </main>
    </div>
  );
}