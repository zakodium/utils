/**
 * True: continue the iteration
 * False: end the iteration
 */
export type RangeComparator = (cursor: number, end: number) => boolean;

export const incrementExclude: RangeComparator = (cursor, end) => cursor < end;
export const decrementExclude: RangeComparator = (cursor, end) => cursor > end;
export const incrementInclude: RangeComparator = (cursor, end) => cursor <= end;
export const decrementInclude: RangeComparator = (cursor, end) => cursor >= end;
