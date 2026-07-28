const BASE_BACKOFF_MS = 1000;
const MAX_BACKOFF_MS = 10000;

/**
 * getReconnectDelay — exponential backoff calculator.
 * attempt 1 -> 1000ms, attempt 2 -> 2000ms, attempt 3 -> 4000ms, capped at 10000ms
 */
export function getReconnectDelay(attempt) {
  return Math.min(BASE_BACKOFF_MS * 2 ** (attempt - 1), MAX_BACKOFF_MS);
}