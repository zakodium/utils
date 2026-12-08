/**
 * Infinite sequence generator.
 * Use `.take(count)` to limit the iteration.
 * @param start - The start value of the sequence.
 * @param step - The step of the sequence.
 * @yields {number} - The sequence values, from start, step by step.
 * @see {import('./range.ts').range} to limit the iteration by value.
 */
export function* sequence(start = 0, step = 1) {
  for (let cursor = start; true; cursor += step) {
    yield cursor;
  }
}
