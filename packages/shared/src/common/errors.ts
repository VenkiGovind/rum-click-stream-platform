import { ZodError } from 'zod';

export class ContractValidationError extends Error {
  readonly issues: ZodError['issues'];

  constructor(message: string, error: ZodError) {
    super(message);
    this.name = 'ContractValidationError';
    this.issues = error.issues;
  }
}
