import type { RangeComparator } from './range_comparators.ts';
import { decrementExclude, incrementExclude } from './range_comparators.ts';

export interface RangeOptions {
  /**
   * @default 0
   */
  start?: number;

  /**
   * Can be negative for decrement sequence
   * @default +1
   */
  step?: number;

  /**
   * @default Infinity if step >=0, else -Infinity
   */
  end?: number;

  /**
   * This options should be use very carefully,
   * or it could end with an unexpected infinite generator.
   * @default cursor < end if step >=0, else cursor > end
   * @see {import('./range_comparators.ts')} - it contains end exclude (defaults) and end include variants.
   */
  comparator?: RangeComparator;
}

/**
 * A flexible range generator.
 * By default, the range is `[start; end[` step by `step`.
 * Use `incrementInclude` or `decrementInclude` to include `end` in range.
 * @param options - The range options.
 * @yields {number} - range iteration values from start (included) to end (excluded by default), step by step.
 */
export function* range(options: RangeOptions = {}) {
  const { start = 0, step = 1 } = options;
  const end = options.end ?? (Math.sign(step) >= 0 ? Infinity : -Infinity);
  const comparator: RangeComparator =
    options.comparator ??
    (Math.sign(step) >= 0 ? incrementExclude : decrementExclude);

  for (let cursor = start; comparator(cursor, end); cursor += step) {
    yield cursor;
  }
}
