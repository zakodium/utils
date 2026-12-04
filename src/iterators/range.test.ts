import { expect, test } from 'vitest';

import { range } from './range.ts';
import { decrementInclude, incrementInclude } from './range_comparators.ts';

test('finite positive sequence', () => {
  const sequence = range({ end: 10 }).toArray();

  expect(sequence).toStrictEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
});

test('finite negative sequence', () => {
  const sequence = range({ end: -10, step: -1 }).toArray();

  expect(sequence).toStrictEqual([0, -1, -2, -3, -4, -5, -6, -7, -8, -9]);
});

test('from 5 to -5 only impairs sequence', () => {
  const sequence = range({ start: 5, end: -5, step: -2 }).toArray();

  expect(sequence).toStrictEqual([5, 3, 1, -1, -3]);
});

test('from 10 to 100', () => {
  const sequence = range({
    start: 10,
    end: 100,
    step: 10,
    comparator: incrementInclude,
  }).toArray();

  expect(sequence).toStrictEqual([10, 20, 30, 40, 50, 60, 70, 80, 90, 100]);
});

test('from 100 to 10', () => {
  const sequence = range({
    start: 100,
    end: 10,
    step: -10,
    comparator: decrementInclude,
  }).toArray();

  expect(sequence).toStrictEqual([100, 90, 80, 70, 60, 50, 40, 30, 20, 10]);
});

test('infinite sequence', () => {
  const positiveSequence = range().drop(10).take(10).toArray();
  const negativeSequence = range({ step: -1 }).drop(10).take(10).toArray();

  expect(positiveSequence).toStrictEqual([
    10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
  ]);
  expect(negativeSequence).toStrictEqual([
    -10, -11, -12, -13, -14, -15, -16, -17, -18, -19,
  ]);
});
