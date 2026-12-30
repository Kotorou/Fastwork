# ADR-0004: Use Server-Side Sessions with Mock Accounts and CMU OAuth

Status: Proposed  
Date: 2026-12-30  
Deciders: Backend Developers, Tech Lead, Product Owner  
Related items: #2, #38, #56, NFR #48

## Context

Fastwork requires authentication and role-based access
for students, employers and administrators.

CMU OAuth is planned for Release 2. However, authentication
is required during Release 1 development and testing.

The system must prevent unauthorized access to personal
data, resumes and assessment results (#48).

## Decision

We will use server-side sessions for authentication
and session management.

Release 1:
- Mock accounts
- Role-based access control
- Server-side sessions

Release 2:
- CMU OAuth integration
- Mapping CMU identities to application accounts
- Continued use of server-side sessions

Session identifiers will be stored in secure HttpOnly
cookies. The backend will enforce access control on
every protected request.

## Alternatives considered

- JWT stored in browser local storage: Rejected because
  server-side sessions simplify session revocation and
  avoid exposing session tokens to JavaScript.
- Waiting for CMU OAuth: Rejected because it would delay
  Release 1 development and testing.

## Consequences

### Good
- Development can begin before CMU OAuth is available.
- Centralized session management and access control.
- Supports different user roles.
- Simplifies session revocation.

### Bad / risks
- Requires server-side session storage.
- Requires session expiration and CSRF protection.
- CMU OAuth integration depends on the results of #56.
- Mock authentication must not allow unintended
  production access.
