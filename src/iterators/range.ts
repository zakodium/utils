/**
 * True: continue the iteration
 * False: end the iteration
 */
export type RangeComparator = (cursor: number, end: number) => boolean;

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
   * @see rangeComparators - it contains end exclude (defaults) and end include variants.
   */
  comparator?: RangeComparator;
}

/**
 * A flexible range generator.
 * @param options
 */
export function* range(options: RangeOptions = {}) {
  const { start = 0, step = 1 } = options;
  const end = options.end ?? (Math.sign(step) >= 0 ? Infinity : -Infinity);
  const comparator: RangeComparator =
    options.comparator ??
    (Math.sign(step) >= 0
      ? incrementExcludeComparator
      : decrementExcludeComparator);

  for (let cursor = start; comparator(cursor, end); cursor += step) {
    yield cursor;
  }
}

const incrementExcludeComparator: RangeComparator = (cursor, end) =>
  cursor < end;
const decrementExcludeComparator: RangeComparator = (cursor, end) =>
  cursor > end;
const incrementIncludeComparator: RangeComparator = (cursor, end) =>
  cursor <= end;
const decrementIncludeComparator: RangeComparator = (cursor, end) =>
  cursor >= end;

export const rangeComparators = Object.freeze({
  increment: Object.freeze({
    end: Object.freeze({
      exclude: incrementExcludeComparator,
      include: incrementIncludeComparator,
    }),
  }),
  decrement: Object.freeze({
    end: Object.freeze({
      exclude: decrementExcludeComparator,
      include: decrementIncludeComparator,
    }),
  }),
});
