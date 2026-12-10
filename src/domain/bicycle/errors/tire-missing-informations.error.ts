export class TireMissingInformationsError extends Error {
  constructor(message: string) {
    super(`TireMissingInformationsError: ${message}`);
  }
}
