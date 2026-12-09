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
