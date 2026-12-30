# ADR-0002: Use a React Web App with a Separate Express API

Status: Proposed  
Date: 2026-12-30  
Deciders: Tech Lead, Frontend Developers, Backend Developers  
Related items: #1, #2, NFR #48, NFR #49

## Context

Fastwork requires role-specific interfaces for students, employers and administrators. The application must support job posting, applications, work-hour approval and skill assessment. The frontend and backend teams need a clear API contract. Personal data must be access-controlled (#48), and pages must load in under two seconds on staging with 10 test users (#49).

## Decision

We will use React 19, TypeScript and Vite for the frontend, and Node.js, Express 5 and TypeScript for a separate backend REST API. The web app will communicate with the API over HTTPS using JSON and multipart requests for resume uploads.

The API will be organized as a modular monolith and will own business logic, authentication, authorization and PostgreSQL access. The API contract will be documented in OpenAPI.

## Alternatives considered

- Next.js full-stack: rejected because a separate frontend and API better support the team's division of work and a reusable API contract.
- Microservices: rejected because multiple independently deployed services would increase operational complexity without a demonstrated need for independent scaling.

## Consequences

Good:
- Frontend and backend can be developed independently.
- Business logic and access control are centralized.
- TypeScript helps maintain consistent types.
- External integrations can be added to the backend in Release 2.

Bad / risks:
- Separate deployments require coordination and consistent configuration.
- The API contract can become inconsistent with the implementation; update OpenAPI and tests in the same pull request.
- Network requests add latency; verify performance against #49 on staging.
