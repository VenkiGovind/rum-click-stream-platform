import { parseWithContract } from '../common/validation.js';
import type { IngestEventsRequest } from './dto.js';
import type { TelemetryEventEnvelope } from './event-envelope.js';
import {
  IngestEventsRequestSchema,
  TelemetryEventEnvelopeSchema,
} from './schemas.js';

export function validateTelemetryEvent(
  input: unknown,
): TelemetryEventEnvelope {
  return parseWithContract(
    TelemetryEventEnvelopeSchema,
    input,
    'Invalid telemetry event envelope.',
  );
}

export function validateIngestEventsRequest(
  input: unknown,
): IngestEventsRequest {
  return parseWithContract(
    IngestEventsRequestSchema,
    input,
    'Invalid ingest events request.',
  );
}

export function isTelemetryEvent(
  input: unknown,
): input is TelemetryEventEnvelope {
  return TelemetryEventEnvelopeSchema.safeParse(input).success;
}
