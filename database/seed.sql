USE support_tickets;

INSERT INTO tickets (subject, description, category, priority, status, created_at) VALUES
('Unable to download monthly invoice PDF', 'Clicking the Download PDF button on the billing page returns a blank screen.', 'BILLING', 'HIGH', 'OPEN', NOW() - INTERVAL 3 DAY),
('Password reset email never arrives', 'Tested with two corporate email addresses and checked spam folders.', 'ACCOUNT', 'URGENT', 'IN_PROGRESS', NOW() - INTERVAL 2 DAY),
('Dashboard chart overlaps on mobile', 'Summary cards clip horizontally on screens narrower than 400px.', 'TECHNICAL', 'MEDIUM', 'RESOLVED', NOW() - INTERVAL 5 DAY),
('Request to update company GST number', 'Need our updated tax registration number reflected on future invoices.', 'BILLING', 'LOW', 'OPEN', NOW() - INTERVAL 1 DAY),
('API rate limit documentation link broken', 'The developer portal link under Integrations returns 404.', 'GENERAL', 'LOW', 'IN_PROGRESS', NOW() - INTERVAL 12 HOUR);

INSERT INTO ticket_status_history (ticket_id, previous_status, new_status, changed_at) VALUES
(2, 'OPEN', 'IN_PROGRESS', NOW() - INTERVAL 36 HOUR),
(3, 'OPEN', 'IN_PROGRESS', NOW() - INTERVAL 4 DAY),
(3, 'IN_PROGRESS', 'RESOLVED', NOW() - INTERVAL 2 DAY),
(5, 'OPEN', 'IN_PROGRESS', NOW() - INTERVAL 6 HOUR);