export class BicycleNotFoundError extends Error {
  constructor(message: string) {
    super(`BicycleNotFoundError, ${message}`);
  }
}
