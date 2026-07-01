# Architecture Guide

This document describes the intended architecture for the RUM and clickstream SaaS platform.

It is designed to help human developers and AI coding agents understand the system before making changes.

## Architecture Goals

The platform should be:

- Production-grade
- Modular
- Type-safe
- Observable
- Secure by default
- Privacy-conscious
- Easy to extend
- Suitable for future multi-tenant SaaS capabilities

## High-Level System

```text
Browser App
   |
   | uses
   v
RUM Clickstream SDK
   |
   | sends telemetry over HTTP
   v
NestJS Ingestion API
   |
   | validates and normalizes events
   v
Prisma ORM
   |
   | persists data
   v
MySQL Database
```

## Main Components

### 1. Browser SDK

Package:

```text
packages/rum-clickstream-sdk
```

The SDK is installed in customer or demo web applications.

Primary responsibilities:

- Initialize with app/project configuration.
- Generate or reuse session IDs.
- Generate event IDs.
- Track page views.
- Track clicks.
- Track custom events.
- Capture selected RUM metrics.
- Queue and batch events.
- Send telemetry to the backend API.
- Fail safely without breaking the host application.

The SDK should be framework-agnostic. React-specific helper utilities may be added later as a separate optional package or adapter.

### 2. Demo React Application

Package:

```text
apps/my-react-app
```

The demo app proves that the SDK works in a realistic frontend application.

Primary responsibilities:

- Initialize the SDK.
- Demonstrate tracking page views.
- Demonstrate tracking button clicks.
- Demonstrate custom business event tracking.
- Demonstrate error tracking.
- Provide sample user flows for manual testing.

The demo app should not contain core SDK logic.

### 3. NestJS Ingestion API

Package:

```text
apps/api
```

The API receives telemetry events from the SDK.

Primary responsibilities:

- Expose telemetry ingestion endpoints.
- Validate request bodies.
- Normalize event payloads.
- Persist events through Prisma.
- Return safe responses.
- Provide health checks.
- Add future authentication and rate limiting.

The API should never trust browser input.

### 4. Prisma Data Layer

Location may be centralized or API-local depending on repository structure.

Primary responsibilities:

- Define database models.
- Manage migrations.
- Generate Prisma client.
- Provide type-safe database access.

Database:

```text
MySQL
```

### 5. Shared Package

Package:

```text
packages/shared
```

Use this for contracts shared by SDK and API.

Primary responsibilities:

- Shared event type definitions.
- Shared constants.
- Shared validation helpers if appropriate.
- Shared enums.

Avoid putting server-only or browser-only logic in the shared package.

## Recommended Monorepo Structure

```text
.
├── apps
│   ├── api
│   │   ├── src
│   │   │   ├── health
│   │   │   ├── telemetry
│   │   │   │   ├── dto
│   │   │   │   ├── telemetry.controller.ts
│   │   │   │   ├── telemetry.service.ts
│   │   │   │   └── telemetry.module.ts
│   │   │   ├── prisma
│   │   │   ├── app.module.ts
│   │   │   └── main.ts
│   │   └── package.json
│   └── my-react-app
│       ├── src
│       │   ├── rum
│       │   ├── components
│       │   ├── pages
│       │   └── main.tsx
│       └── package.json
├── packages
│   ├── rum-clickstream-sdk
│   │   ├── src
│   │   │   ├── client
│   │   │   ├── queue
│   │   │   ├── transport
│   │   │   ├── types
│   │   │   └── index.ts
│   │   └── package.json
│   └── shared
│       ├── src
│       │   ├── telemetry
│       │   └── index.ts
│       └── package.json
├── docs
├── prisma
├── package.json
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── README.md
├── CONTRIBUTING.md
├── ARCHITECTURE.md
└── CODING_GUIDELINES.md
```

Preserve the actual repository structure if it already exists and differs from this recommendation.

## Telemetry Event Flow

```text
User interacts with web app
   |
SDK captures event
   |
SDK enriches event with metadata
   |
SDK places event in queue
   |
SDK flushes batch to API
   |
API validates payload
   |
API normalizes event
   |
API persists event using Prisma
   |
MySQL stores event
```

## Event Envelope

Use a common event envelope for consistency.

Recommended shape:

```ts
export type TelemetryEventType =
  | 'page_view'
  | 'click'
  | 'custom'
  | 'web_vital'
  | 'error'
  | 'network';

export type TelemetryEvent = {
  eventId: string;
  eventType: TelemetryEventType;
  appId: string;
  environment: string;
  sessionId: string;
  anonymousUserId?: string;
  timestamp: string;
  url?: string;
  referrer?: string;
  userAgent?: string;
  sdkVersion?: string;
  metadata?: Record<string, unknown>;
  payload: Record<string, unknown>;
};
```

## SDK Public API Direction

Recommended initial SDK API:

```ts
type RumClientConfig = {
  endpoint: string;
  appId: string;
  environment: string;
  debug?: boolean;
  flushIntervalMs?: number;
  batchSize?: number;
};

class RumClient {
  constructor(config: RumClientConfig);

  trackPageView(metadata?: Record<string, unknown>): void;

  trackClick(
    elementName: string,
    metadata?: Record<string, unknown>
  ): void;

  trackEvent(
    eventName: string,
    payload?: Record<string, unknown>
  ): void;

  captureError(
    error: Error,
    metadata?: Record<string, unknown>
  ): void;

  flush(): Promise<void>;

  shutdown(): Promise<void>;
}
```

## API Endpoint Direction

Initial endpoint:

```text
POST /v1/events
```

Request body:

```ts
type IngestEventsRequest = {
  events: TelemetryEvent[];
};
```

Response body:

```ts
type IngestEventsResponse = {
  accepted: number;
  rejected: number;
  requestId: string;
};
```

## Database Direction

Initial Prisma models may include:

```prisma
model TelemetryEvent {
  id              String   @id @default(cuid())
  eventId         String   @unique
  eventType       String
  appId           String
  environment     String
  sessionId       String
  anonymousUserId String?
  timestamp       DateTime
  url             String?
  referrer        String?
  userAgent       String?
  sdkVersion      String?
  metadataJson    Json?
  payloadJson     Json
  createdAt       DateTime @default(now())

  @@index([appId, timestamp])
  @@index([sessionId, timestamp])
  @@index([eventType, timestamp])
}
```

Future SaaS models may include:

```prisma
model Tenant
model Project
model ApiKey
model User
model Session
```

Do not add multi-tenant complexity until the initial ingestion path is working.

## Security Architecture

Initial security rules:

- Do not store secrets in frontend code.
- Do not trust client-submitted app IDs blindly in production.
- Add API key or project key validation in a hardening phase.
- Add request body size limits.
- Add rate limiting.
- Validate DTOs.
- Sanitize or block sensitive fields.
- Avoid collecting PII by default.

## Privacy Architecture

The SDK must avoid collecting sensitive data unless explicitly configured.

Default exclusions:

- Password fields
- Hidden fields
- Token-like fields
- Payment fields
- Full text input values
- Cookies
- Local storage values
- Session storage values

Click tracking should prefer stable non-sensitive identifiers:

- Element role
- Element tag name
- Safe `data-*` attributes
- Explicit developer-provided names
- Button text only if safe and configurable

## Error Handling

SDK errors should not crash the host application.

API errors should return safe responses and log server-side details.

Recommended behavior:

- SDK network failure: keep or drop events based on retry policy.
- Invalid event: API rejects the event and logs reason.
- Partial batch failure: API reports accepted/rejected counts.
- Database failure: API returns 5xx and logs error.

## Observability

API should eventually support:

- Structured logs
- Request IDs
- Health endpoint
- Metrics
- Error tracking
- Slow request logging

SDK should eventually support:

- Debug mode
- Internal error hooks
- Safe console logging only when debug is enabled

## Testing Strategy

### SDK

Test:

- Client initialization
- Event creation
- Queue behavior
- Batch flushing
- Failed network behavior
- Public API behavior

### API

Test:

- DTO validation
- Controller response
- Service behavior
- Persistence behavior
- Invalid payload handling

### Demo App

Test:

- App builds successfully
- SDK initializes
- Buttons trigger event calls

## Development Phases

### Phase 0: Foundation

- Confirm monorepo structure.
- Add docs.
- Add shared coding standards.
- Add env examples.
- Confirm build scripts.

### Phase 1: SDK Scaffold

- Create package.
- Add public client.
- Add types.
- Add build config.
- Add basic tests.

### Phase 2: SDK Queue and Transport

- Add in-memory queue.
- Add batch sending.
- Add fetch transport.
- Add flush interval.
- Add manual flush.

### Phase 3: API Ingestion

- Add NestJS telemetry module.
- Add DTOs.
- Add validation.
- Add controller and service.
- Add health endpoint.

### Phase 4: Database Persistence

- Add Prisma schema.
- Add migration.
- Add Prisma service.
- Persist telemetry events.
- Add indexes.

### Phase 5: Demo React Integration

- Initialize SDK.
- Track page views.
- Track button clicks.
- Track custom events.
- Show debugging output.

### Phase 6: SaaS Hardening

- Add project/app identity model.
- Add API key validation.
- Add tenant/project separation.
- Add rate limiting.
- Add request limits.
- Add structured logs.

### Phase 7: Packaging and Deployment

- Prepare SDK npm publishing.
- Add CI/CD.
- Add Docker deployment if needed.
- Add deployment docs.

## Architecture Rules for Coding Agents

When using Codex or another AI coding agent:

- Do not modify architecture without explaining why.
- Do not add dependencies without justification.
- Do not mix SDK and API concerns.
- Do not put React dependencies inside the core SDK.
- Do not expose Prisma models as public API contracts.
- Do not collect sensitive data by default.
- Do not make broad unrelated refactors.
- Implement one phase at a time.
- Always summarize changed files.
- Always run available validation commands.
