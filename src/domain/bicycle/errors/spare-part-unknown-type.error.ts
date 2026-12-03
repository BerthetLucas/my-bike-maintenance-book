export class SparePartUnknownTypeError extends Error {
  constructor(message: string) {
    super(`SparePartUnknownTypeError: ${message}`);
  }
}
