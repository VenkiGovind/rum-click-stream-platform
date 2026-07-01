# Project Constitution

This document defines the laws of the VBG Observability Platform repository.

All humans and AI coding agents must follow these rules.

## 1. Product Identity

The product is not just a RUM SDK. It is an observability platform that starts with browser RUM and clickstream analytics.

Initial modules:

- Browser SDK
- Ingestion API
- Telemetry persistence
- React demo app

Future modules:

- Dashboard
- Multi-tenancy
- API keys
- Analytics
- Session replay
- Heatmaps
- Alerts
- AI insights

## 2. Architecture Principles

- The SDK must be framework-agnostic.
- The API must be versioned.
- Events must use a documented schema.
- Database access must go through Prisma.
- Public contracts must be type-safe.
- Business logic must not live in controllers.
- UI demo code must not contain SDK internals.
- Shared contracts belong in a shared package.

## 3. AI Agent Rules

AI agents must:

1. Inspect the repository before editing.
2. Read project documentation before coding.
3. Produce a short implementation plan.
4. Work one phase at a time.
5. Avoid broad unrelated refactoring.
6. Use pnpm only.
7. Use strict TypeScript.
8. Run relevant validation commands.
9. Summarize changed files and risks.

AI agents must not:

- Add dependencies without justification.
- Change architecture silently.
- Collect sensitive data by default.
- Use `any` unless clearly justified.
- Mix SDK, API, and UI responsibilities.
- Generate large uncontrolled changes.

## 4. Security and Privacy Rules

The platform must avoid collecting sensitive data by default.

Never collect by default:

- Passwords
- Tokens
- Cookies
- Credit card data
- Social security numbers
- Health information
- Full form input values
- Hidden fields

Any future sensitive data collection must be explicitly designed, reviewed, documented, and configurable.

## 5. Coding Standards

- Use TypeScript.
- Prefer explicit public types.
- Avoid `any`.
- Keep changes small.
- Add tests for meaningful logic.
- Validate external input.
- Use DTOs for API input.
- Do not expose Prisma models directly as public API contracts.

## 6. Definition of Done

A phase is complete only when:

- Code builds.
- Typecheck passes.
- Lint passes or exceptions are documented.
- Tests pass or missing test setup is documented.
- Changed files are summarized.
- Risks are documented.
- Next steps are identified.
