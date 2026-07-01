import type { ZodSchema } from 'zod';

import { ContractValidationError } from './errors.js';

export function parseWithContract<T>(
  schema: ZodSchema<T>,
  input: unknown,
  message: string,
): T {
  const result = schema.safeParse(input);

  if (!result.success) {
    throw new ContractValidationError(message, result.error);
  }

  return result.data;
}
