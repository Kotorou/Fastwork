# ADR-0003: Host Staging on Render and Neon and Production on a Faculty VM

Status: Proposed  
Date: 2026-12-30  
Deciders: DevOps Lead, Tech Lead, Product Owner  
Related items: #1, #52, NFR #48, NFR #49

## Context

Fastwork needs separate staging and production environments
for development, testing and deployment.

Staging should minimize infrastructure costs and use
synthetic data only.

Production hosting and data storage constraints must be
confirmed with the client (#52).

## Decision

Staging:
- Frontend: Render static site
- Backend: Render web service
- Database: Neon PostgreSQL

Production:
- Faculty virtual machine
- Docker Compose
- Reverse proxy with HTTPS

If the faculty VM is unavailable, Render and Neon will
be considered as fallback options.

GitHub Actions will be used for CI/CD automation.

## Alternatives considered

- Render PostgreSQL: Not selected in favor of Neon for
  the proposed staging environment.
- Cloud hosting for all environments: Not selected as
  the primary production plan.
- One shared VM: Rejected to maintain isolation between
  staging and production.

## Consequences

### Good
- Low initial infrastructure costs.
- Separate staging and production environments.
- Automated deployment through CI/CD.
- Easier development and integration testing.

### Bad / risks
- Free-tier limitations may affect performance.
- Faculty VM availability is not yet confirmed.
- Staging and production configurations may differ.
- Database backups and infrastructure maintenance are required.
