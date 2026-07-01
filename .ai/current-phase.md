# Current Phase

## Active Milestone

Milestone 1: Shared Contracts

## Goal

Create the `packages/shared` package that defines shared telemetry contracts, DTOs, constants, Zod schemas, and validator helpers for the Observability Platform SaaS.

## Implementation Scope

Allowed changes:

- `packages/shared/**`
- Root `package.json` only if needed for workspace scripts or package registration
- `pnpm-workspace.yaml` only if needed to include `packages/*`
- Lockfile updates only if dependencies are installed through pnpm

## Required Deliverables

- Shared telemetry event contracts
- Event type constants
- Runtime environment constants
- Web vital constants
- Payload types
- Ingest request/response DTOs
- Health response DTO
- Zod validation schemas
- Validator helper functions
- Public barrel exports
- Tests, if test tooling exists or can be added consistently

## Explicitly Out of Scope

Do not implement:

- Browser SDK
- NestJS API
- Prisma schema
- Database migrations
- React demo app features
- Web portal
- Authentication
- Multi-tenancy
- Analytics dashboard

## Required Documents to Follow

Before coding, read:

- `PROJECT_CONSTITUTION.md`
- `README.md`
- `docs/PROJECT_ROADMAP.md`
- `docs/02-Shared-Contracts/SHARED_CONTRACTS_SPECIFICATION.md`
- `docs/02-Shared-Contracts/PHASE_1_ACCEPTANCE_CRITERIA.md`

## Completion Criteria

Milestone 1 is complete when:

- `packages/shared` exists.
- `@vbg/shared` builds successfully.
- Shared types are exported from `src/index.ts`.
- Zod schemas are exported.
- Validator helpers are exported.
- Tests pass if test setup exists.
- Validation results are summarized.
- No out-of-scope implementation was added.
