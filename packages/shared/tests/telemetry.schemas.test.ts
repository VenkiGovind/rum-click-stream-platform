import { describe, expect, it } from 'vitest';

import {
  CURRENT_SCHEMA_VERSION,
  IngestEventsRequestSchema,
  IngestEventsResponseSchema,
  MAX_BATCH_SIZE,
  RuntimeEnvironments,
  TelemetryEventTypes,
  validateTelemetryEvent,
} from '../src/index.js';

const validPageViewEvent = {
  schemaVersion: CURRENT_SCHEMA_VERSION,
  eventId: 'evt_123',
  eventType: TelemetryEventTypes.PageView,
  timestamp: '2026-07-01T12:00:00.000Z',
  appId: 'demo-react-app',
  environment: RuntimeEnvironments.Local,
  sessionId: 'sess_123',
  anonymousUserId: 'anon_123',
  pageUrl: 'http://localhost:5173/pricing',
  referrer: 'http://localhost:5173/',
  userAgent: 'Vitest',
  sdkVersion: '1.0.0',
  metadata: {
    source: 'unit-test',
  },
  payload: {
    path: '/pricing',
    title: 'Pricing',
    query: '?plan=pro',
  },
};

describe('telemetry schemas', () => {
  it('accepts a valid page view event', () => {
    expect(() => validateTelemetryEvent(validPageViewEvent)).not.toThrow();
  });

  it('rejects missing required envelope fields', () => {
    const { appId: _appId, ...missingAppId } = validPageViewEvent;

    expect(() => validateTelemetryEvent(missingAppId)).toThrow();
  });

  it('rejects an invalid event type', () => {
    expect(() =>
      validateTelemetryEvent({
        ...validPageViewEvent,
        eventType: 'invalid_event',
      }),
    ).toThrow();
  });

  it('rejects batches larger than the maximum batch size', () => {
    const request = {
      events: Array.from({ length: MAX_BATCH_SIZE + 1 }, (_, index) => ({
        ...validPageViewEvent,
        eventId: `evt_${index}`,
      })),
    };

    expect(IngestEventsRequestSchema.safeParse(request).success).toBe(false);
  });

  it('accepts a valid ingest response', () => {
    expect(
      IngestEventsResponseSchema.safeParse({
        accepted: 1,
        rejected: 0,
        requestId: 'req_123',
      }).success,
    ).toBe(true);
  });
});
