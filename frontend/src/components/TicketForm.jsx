import { useState } from 'react';
import { TICKET_CATEGORIES, TICKET_PRIORITIES } from '../api/tickets';

const INITIAL_FORM = {
  subject: '',
  description: '',
  category: 'TECHNICAL',
  priority: 'MEDIUM',
};

export default function TicketForm({ onSubmit, submitting }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [validationError, setValidationError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setValidationError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.subject.trim() || !form.description.trim()) {
      setValidationError('Subject and description are required.');
      return;
    }

    const ok = await onSubmit(form);
    if (ok) {
      setForm(INITIAL_FORM);
    }
  };

  return (
    <section className="card">
      <h2>Submit New Ticket</h2>
      {validationError && <p className="alert alert-error">{validationError}</p>}

      <form onSubmit={handleSubmit} className="ticket-form">
        <label>
          Subject *
          <input
            type="text"
            name="subject"
            maxLength={150}
            value={form.subject}
            onChange={handleChange}
            placeholder="Brief summary of the issue"
            required
          />
        </label>

        <label>
          Description *
          <textarea
            name="description"
            rows={3}
            value={form.description}
            onChange={handleChange}
            placeholder="Describe the steps to reproduce or details of your request"
            required
          />
        </label>

        <div className="form-row">
          <label>
            Category
            <select name="category" value={form.category} onChange={handleChange}>
              {TICKET_CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
          </label>

          <label>
            Priority
            <select name="priority" value={form.priority} onChange={handleChange}>
              {TICKET_PRIORITIES.map((p) => (
                <option key={p.value} value={p.value}>{p.label}</option>
              ))}
            </select>
          </label>
        </div>

        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? 'Submitting…' : 'Create Ticket'}
        </button>
      </form>
    </section>
  );
}