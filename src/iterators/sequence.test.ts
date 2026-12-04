import { expect, test } from 'vitest';

import { sequence } from './sequence.ts';

test('default', () => {
  const values = sequence().take(10).toArray();

  expect(values).toStrictEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
});

test('default negative', () => {
  const values = sequence(undefined, -1).take(10).toArray();

  expect(values).toStrictEqual([0, -1, -2, -3, -4, -5, -6, -7, -8, -9]);
});

test('pairs except 0', () => {
  const values = sequence(2, 2).take(10).toArray();

  expect(values).toStrictEqual([2, 4, 6, 8, 10, 12, 14, 16, 18, 20]);
});

test('impairs negative', () => {
  const values = sequence(-1, -2).take(10).toArray();

  expect(values).toStrictEqual([-1, -3, -5, -7, -9, -11, -13, -15, -17, -19]);
});
