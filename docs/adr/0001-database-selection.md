# ADR-0001: Use PostgreSQL for Application Data

Status: Proposed
Date: 2026-12-30
Deciders: Tech Lead, Backend Developers
Related items: #15, #19, #21, #25, NFR #48, NFR #50

## Context

Fastwork needs to store users, jobs, applications, student
resumes, work hours, skill assessments and audit records.

These data have multiple relationships and require data
consistency, access control and reliable transactions.

Student resumes must be limited to PDF files of up to 5 MB.

## Decision

We will use PostgreSQL 17 as the primary database for all
application data, including student resumes.

Resumes will be stored as binary data using BYTEA.
The backend API will control access to personal data.

## Alternatives considered

- MongoDB: Rejected because Fastwork requires relational
  data, foreign key constraints and transactions.

- Separate object storage: Rejected for the initial release
  to reduce infrastructure and backup complexity.

- Local file storage: Rejected because files may be lost
  during redeployment if storage is not persistent.

## Consequences

### Good

- Supports relational data and data integrity.
- Supports transactions for work-hour confirmation.
- Simplifies backup and restoration.
- Reduces the number of infrastructure components.
- Supports audit records for NFR #50.

### Bad / risks

- Storing resumes increases database size.
- Database schema changes require migrations.
- Resume access must be enforced by the backend API.
- Database storage usage must be monitored.
