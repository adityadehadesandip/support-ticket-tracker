# Support Ticket Tracker

A full-stack web application for reporting support issues, tracking ticket resolution progress, viewing a live summary dashboard, and auditing every status transition.

## Tech Stack

- **Frontend:** React, Vite, CSS
- **Backend:** Java 21, Spring Boot 4.2, Spring Data JPA, Bean Validation
- **Database:** MySQL 8+

## Prerequisites

- Java 21 (JDK 21)
- Apache Maven 3.9+
- Node.js 20+ and npm
- MySQL 8+

## 1. Database Setup

Run the schema and sample data scripts against your local MySQL server:

```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql
```
## Screenshots

### 1. Dashboard & Ticket List
![Dashboard and Ticket List](screenshots/01-dashboard.jpg)

### 2. Ticket Creation & Success Notification
![Create Ticket Success](screenshots/02-create-ticket-success.jpg)

### 3. Ticket Details & Status Audit History
![Ticket Details and Status History](screenshots/03-ticket-details-history.jpg)

### 4. Filtering by Status & Category
![Filtered Ticket List](screenshots/04-filter-tickets.jpg)

### 5. Frontend Form Validation
![Form Validation](screenshots/05-form-validation.jpg)

### 6. Backend Dashboard Summary API
![Backend Dashboard API](screenshots/06-api-dashboard.jpg)

### 7. Backend 404 Error Handling
![Backend 404 Error](screenshots/07-api-404-error.jpg)