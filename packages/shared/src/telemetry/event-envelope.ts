import type { z } from 'zod';

import type { TelemetryEventEnvelopeSchema } from './schemas.js';

export type TelemetryEventEnvelope = z.infer<
  typeof TelemetryEventEnvelopeSchema
>;
