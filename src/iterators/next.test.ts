import { expect, test } from 'vitest';

import { next } from './next.ts';
import { sequence } from './sequence.ts';

test('next', () => {
  const iterator = sequence();

  expect(next(iterator)).toStrictEqual([0, false]);
  expect(next(iterator)).toStrictEqual([1, false]);
  expect(next(iterator)).toStrictEqual([2, false]);
  expect(next(iterator)).toStrictEqual([3, false]);
  expect(next(iterator)).toStrictEqual([4, false]);
});

test('next with returns', () => {
  // eslint-disable-next-line unicorn/consistent-function-scoping
  function* getIterator() {
    yield 1;
    return 'Hello';
  }

  const iterator = getIterator();

  expect(next(iterator)).toStrictEqual([1, false]);
  expect(next(iterator)).toStrictEqual([undefined, true]);
});
