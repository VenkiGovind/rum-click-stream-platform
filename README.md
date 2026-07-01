# RUM & Clickstream SaaS Platform

Production-grade monorepo for a Real User Monitoring (RUM) and user clickstream tracking platform.

This platform contains:

- A TypeScript browser SDK for web applications.
- A NestJS API service to ingest telemetry.
- A MySQL database accessed through Prisma ORM.
- A React demo application that integrates the SDK.
- Shared TypeScript types and validation contracts.

## Product Goal

The goal of this platform is to collect client-side user behavior and real user monitoring signals from web applications, send them to a backend ingestion API, persist them in MySQL, and make the data available for future analytics, dashboards, alerts, and reporting.

The platform should support:

- Page views
- User clicks
- Custom business events
- Web vitals
- JavaScript errors
- API/network timing
- Session tracking
- Anonymous user tracking
- Application/environment metadata
- Future tenant/project-level isolation

## Tech Stack

### Monorepo

- pnpm workspace
- TypeScript
- Shared linting and formatting
- Package-based architecture

### Client SDK

- TypeScript
- Browser-first SDK
- Framework-agnostic core
- Usable from React, Angular, Vue, and vanilla JavaScript
- Publishable as an npm package
- Package name: `@vbg/rum-clickstream-sdk`

### API Service

- Node.js
- NestJS
- Prisma ORM
- MySQL
- DTO validation
- Structured logging
- Health checks
- Future support for authentication, rate limiting, and tenant isolation

### Demo App

- React
- TypeScript
- Vite
- MUI
- Uses the SDK to publish sample RUM and clickstream events

## Expected Workspace Structure

```text
.
├── apps
│   ├── api
│   │   └── NestJS ingestion API
│   └── my-react-app
│       └── React demo application
├── packages
│   ├── rum-clickstream-sdk
│   │   └── Browser SDK package
│   └── shared
│       └── Shared types, constants, and validation contracts
├── prisma
│   └── Prisma schema and migrations, if centralized
├── docs
│   └── Architecture and design documentation
├── package.json
├── pnpm-workspace.yaml
├── tsconfig.base.json
└── README.md
```

If the current repository structure differs, preserve the existing structure unless a change is explicitly requested.

## Core Packages

### `apps/api`

The API service receives telemetry from the SDK and persists it.

Responsibilities:

- Expose ingestion endpoints.
- Validate incoming telemetry payloads.
- Normalize event data.
- Persist events through Prisma.
- Provide health-check endpoints.
- Return safe API responses.
- Avoid storing sensitive data unless explicitly designed and reviewed.

Expected API examples:

```text
GET  /health
POST /v1/events
POST /v1/rum
POST /v1/clickstream
```

### `packages/rum-clickstream-sdk`

The SDK runs inside browser-based applications.

Responsibilities:

- Initialize with project/app configuration.
- Track page views.
- Track click events.
- Track custom events.
- Capture selected RUM metrics.
- Queue events safely.
- Flush events to the ingestion API.
- Retry failed sends conservatively.
- Avoid blocking the UI thread.
- Avoid collecting sensitive form values by default.

Expected public API example:

```ts
import { RumClient } from '@vbg/rum-clickstream-sdk';

const rum = new RumClient({
  endpoint: 'http://localhost:3000/v1/events',
  appId: 'demo-react-app',
  environment: 'local',
});

rum.trackPageView();
rum.trackClick('signup-button');
rum.trackEvent('checkout_started', { plan: 'pro' });
```

### `apps/my-react-app`

The demo app validates SDK usage.

Responsibilities:

- Initialize the SDK.
- Demonstrate page-view tracking.
- Demonstrate click tracking.
- Demonstrate custom event tracking.
- Demonstrate error/RUM tracking.
- Provide realistic test flows for development.

## Development Setup

Install dependencies:

```bash
pnpm install
```

Build all packages:

```bash
pnpm build
```

Run lint:

```bash
pnpm lint
```

Run type checks:

```bash
pnpm typecheck
```

Run tests:

```bash
pnpm test
```

Run API locally:

```bash
pnpm --filter api dev
```

Run React demo locally:

```bash
pnpm --filter my-react-app dev
```

Run SDK build:

```bash
pnpm --filter @vbg/rum-clickstream-sdk build
```

## Environment Variables

Create `.env` files from `.env.example`.

Typical API variables:

```bash
DATABASE_URL="mysql://user:password@localhost:3306/rum_saas"
PORT=3000
NODE_ENV=development
```

Typical demo app variables:

```bash
VITE_RUM_ENDPOINT="http://localhost:3000/v1/events"
VITE_APP_ID="my-react-app"
VITE_APP_ENV="local"
```

## Data Model Direction

Initial core entities should include:

- Tenant
- Project/Application
- Session
- Event
- RumMetric
- ClickEvent
- ErrorEvent

Prefer a flexible event envelope with typed event payloads.

Example high-level telemetry envelope:

```ts
type TelemetryEvent = {
  eventId: string;
  eventType: 'page_view' | 'click' | 'custom' | 'web_vital' | 'error' | 'network';
  appId: string;
  sessionId: string;
  anonymousUserId?: string;
  timestamp: string;
  url?: string;
  userAgent?: string;
  metadata?: Record<string, unknown>;
  payload: Record<string, unknown>;
};
```

## Coding Standards

- Use TypeScript everywhere.
- Avoid `any`; prefer `unknown` with narrowing.
- Keep public SDK APIs stable and well documented.
- Keep backend DTOs separate from Prisma entities.
- Validate all incoming API payloads.
- Never trust browser input.
- Avoid storing PII by default.
- Keep changes small and reviewable.
- Do not introduce new dependencies without explaining why.
- Prefer production-quality code over quick scaffolding.
- Add tests for meaningful business logic.

## Codex Usage Instructions

When using Codex or another coding agent:

1. Ask it to inspect the repository before editing.
2. Ask for a plan before implementation.
3. Implement one phase at a time.
4. Require it to summarize changed files.
5. Require it to run lint, typecheck, build, and tests where possible.
6. Do not allow broad rewrites unless explicitly requested.

Recommended first Codex prompt:

```text
Inspect this repository and explain the current workspace structure. Do not modify files. Identify missing configuration, risks, and the best next implementation phase for a RUM and clickstream SaaS platform using TypeScript, React, NestJS, Prisma, MySQL, and pnpm.
```

Recommended implementation prompt:

```text
Implement the next phase only. Keep the change small and production-quality. Follow README.md, CONTRIBUTING.md, ARCHITECTURE.md, and CODING_GUIDELINES.md. After editing, run the relevant validation commands and summarize changed files, risks, and follow-up tasks.
```

## Current Implementation Phases

### Phase 0: Repository Baseline

- Confirm pnpm workspace structure.
- Add standard docs and coding guidelines.
- Confirm lint, format, build, and typecheck commands.
- Add `.env.example`.

### Phase 1: SDK Package Scaffold

- Create `@vbg/rum-clickstream-sdk`.
- Add TypeScript build configuration.
- Add public SDK client class.
- Add event type definitions.
- Add minimal unit test setup.

### Phase 2: SDK Event Queue

- Add event queue.
- Add batching.
- Add flush behavior.
- Add retry placeholder.
- Add browser-safe storage/session ID handling.

### Phase 3: API Ingestion Service

- Create NestJS ingestion module.
- Add DTO validation.
- Add event controller.
- Add service layer.
- Add health endpoint.

### Phase 4: Prisma + MySQL Persistence

- Add Prisma schema.
- Add migrations.
- Add repository/service persistence layer.
- Add indexes for event timestamp, app ID, session ID, event type.

### Phase 5: React Demo App Integration

- Initialize SDK in React app.
- Track page views.
- Track click events.
- Track custom events.
- Display local debug output.

### Phase 6: Hardening

- Add rate limiting.
- Add API key/project key validation.
- Add request size limits.
- Add security headers.
- Add structured logging.
- Add error handling.

### Phase 7: Packaging and Deployment

- Prepare SDK for npm publishing.
- Add CI checks.
- Add Docker support if needed.
- Add deployment documentation.

## Definition of Done

A phase is complete when:

- Code builds successfully.
- TypeScript typecheck passes.
- Lint passes or known issues are documented.
- Tests pass or missing test setup is documented.
- New behavior is documented.
- Changed files are summarized.
- Follow-up risks are listed.
