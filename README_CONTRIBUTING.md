# Contributing Guide

This guide defines how developers and coding agents should work in this repository.

It is intentionally specific because this project is expected to be developed with assistance from Codex or similar AI coding agents.

## Project Principles

- Build production-quality code.
- Make small, reviewable changes.
- Prefer clear architecture over clever shortcuts.
- Keep SDK, API, database, and demo app responsibilities separate.
- Use TypeScript consistently.
- Validate all external input.
- Avoid collecting sensitive data by default.
- Keep public SDK APIs stable.
- Document meaningful changes.

## Before Making Changes

Before editing code, inspect the repository and understand:

- Current folder structure.
- Existing package names.
- Available scripts.
- Existing TypeScript configuration.
- Existing lint/test/build setup.
- Existing environment files.
- Existing Prisma schema, if present.

Do not reorganize folders unless explicitly requested.

## Branching

Use feature branches for meaningful work.

Recommended branch naming:

```text
feature/sdk-scaffold
feature/api-ingestion
feature/prisma-events
fix/sdk-flush-error
chore/update-docs
```

## Commit Style

Use clear commit messages.

Examples:

```text
feat(sdk): add event queue
feat(api): add telemetry ingestion endpoint
feat(prisma): add event persistence schema
fix(sdk): handle failed flush response
chore(docs): add architecture guide
```

## Package Management

Use pnpm only.

Do not use npm or yarn unless explicitly requested.

Correct:

```bash
pnpm install
pnpm add <package> --filter <workspace>
pnpm --filter <workspace> build
```

Avoid:

```bash
npm install
yarn add
```

## TypeScript Standards

- Prefer explicit types for public APIs.
- Avoid `any`.
- Use `unknown` when the shape is not known.
- Use type guards or validation before accessing unknown data.
- Keep shared types in a shared package when used across SDK and API.
- Avoid duplicating event contract definitions.

## React Standards

For the demo React app:

- Use TypeScript.
- Use functional components.
- Use hooks appropriately.
- Prefer MUI for UI components.
- Keep SDK initialization isolated in a dedicated file or provider.
- Avoid mixing demo UI logic with SDK internals.

Recommended structure:

```text
apps/my-react-app/src
├── app
├── components
├── rum
│   └── rumClient.ts
├── pages
└── main.tsx
```

## NestJS Standards

For the API service:

- Use modules, controllers, services, and DTOs.
- Keep validation in DTOs.
- Keep business logic in services.
- Keep persistence logic isolated from controllers.
- Do not expose Prisma models directly as API contracts.
- Use dependency injection.
- Add health checks.
- Use structured logging.

Recommended structure:

```text
apps/api/src
├── app.module.ts
├── main.ts
├── health
├── telemetry
│   ├── dto
│   ├── telemetry.controller.ts
│   ├── telemetry.service.ts
│   └── telemetry.module.ts
└── prisma
```

## Prisma Standards

- Use Prisma schema as the source of truth for database models.
- Use migrations for schema changes.
- Add indexes for frequent query patterns.
- Keep raw SQL to a minimum.
- Do not store sensitive user data unless explicitly required.
- Prefer IDs, timestamps, event type, session ID, app ID, and tenant/project identifiers as indexed fields.

Recommended commands:

```bash
pnpm prisma generate
pnpm prisma migrate dev
pnpm prisma studio
```

Use the actual workspace-specific commands if they differ.

## SDK Standards

The SDK must be browser-safe and framework-agnostic.

The SDK should:

- Avoid direct dependency on React.
- Avoid collecting form values by default.
- Avoid blocking rendering or user interactions.
- Support event batching.
- Support manual flush.
- Fail safely when the ingestion endpoint is unavailable.
- Provide debug logging only when configured.
- Keep a stable public API.

The SDK should not:

- Store secrets in browser code.
- Collect passwords, tokens, payment data, or sensitive form fields.
- Crash the host application.
- Require a backend framework.
- Require React-specific APIs.

## Security and Privacy

Telemetry can accidentally include sensitive data. Be conservative.

Default behavior should avoid collecting:

- Passwords
- Tokens
- Cookies
- Full form values
- Credit card data
- Social security numbers
- Health data
- Precise personal identifiers

Before adding new data collection, document:

- What is collected.
- Why it is needed.
- How it is stored.
- How it can be disabled or filtered.

## Validation Checklist

Before considering work complete, run the relevant commands:

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm test
```

If a command does not exist, document that clearly in the final summary.

For API changes, also validate:

```bash
pnpm --filter api build
pnpm --filter api test
```

For SDK changes:

```bash
pnpm --filter @vbg/rum-clickstream-sdk build
pnpm --filter @vbg/rum-clickstream-sdk test
```

For React demo changes:

```bash
pnpm --filter my-react-app build
```

Use actual package names from the repository if different.

## Pull Request Expectations

Every PR or coding-agent change summary should include:

- What changed.
- Why it changed.
- Files modified.
- Validation commands run.
- Tests added or skipped.
- Risks or known limitations.
- Suggested next steps.

## AI Coding Agent Rules

When using Codex, Cline, Continue, or another agent, give it this instruction:

```text
Follow README.md, CONTRIBUTING.md, ARCHITECTURE.md, and CODING_GUIDELINES.md. Do not make broad unrelated changes. Work one phase at a time. Before editing, inspect the current repository. After editing, summarize changed files and run relevant validation commands.
```

## Good Agent Prompt Pattern

Use this pattern:

```text
Task:
Implement <specific feature>.

Scope:
Only modify files needed for this feature.

Constraints:
- Use TypeScript.
- Use pnpm.
- Follow existing folder structure.
- Do not introduce new dependencies without explaining why.
- Keep changes production-quality.
- Add or update tests where appropriate.

Validation:
Run lint, typecheck, build, and tests if available.

Output:
Summarize changed files, validation results, risks, and next steps.
```

## Bad Agent Prompt Pattern

Avoid prompts like:

```text
Build the whole app.
Make everything production-ready.
Fix all issues.
Refactor the project.
```

These are too broad and can cause uncontrolled changes.

## Definition of Done

A change is done when:

- It solves the requested task.
- It does not introduce unrelated changes.
- TypeScript passes.
- Build passes.
- Tests pass or missing tests are documented.
- Code is understandable and maintainable.
- Important decisions are documented.
