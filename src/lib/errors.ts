export class ApiClientError extends Error {
  public readonly code: string;
  public readonly traceId: string;

  constructor(message: string, code: string, traceId: string) {
    super(message);
    this.code = code;
    this.traceId = traceId;
  }
}
