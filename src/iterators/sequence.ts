/**
 * Infinite sequence generator.
 * Use `.take(count)` to limit the iteration.
 * @param start
 * @param step
 * @see {import('./range.ts').range} to limit the iteration by value
 */
export function* sequence(start = 0, step = 1) {
  for (let cursor = start; true; cursor += step) {
    yield cursor;
  }
}
