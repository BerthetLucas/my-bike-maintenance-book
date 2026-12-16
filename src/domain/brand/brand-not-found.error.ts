export class BrandNotFoundError extends Error {
  constructor(message: string) {
    super(`BrandNotFoundError, ${message}`);
  }
}
