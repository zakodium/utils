import { expect, expectTypeOf, test } from 'vitest';

import { collect } from './collect.ts';
import { map, set } from './collect_collectors.ts';
import { sequence } from './sequence.ts';

test('default collect array', () => {
  const iterator = sequence().take(5);

  expect(collect(iterator)).toStrictEqual([[0, 1, 2, 3, 4], undefined]);

  expectTypeOf(collect(iterator)).toEqualTypeOf<
    [values: number[], undefined]
  >();
});

test('collect to set', () => {
  const iterator = sequence(1, 0).take(5);

  expect(collect(iterator, set<number>())).toStrictEqual([
    new Set([1]),
    undefined,
  ]);

  expectTypeOf(collect(iterator, set<number>())).toEqualTypeOf<
    [values: Set<number>, undefined]
  >();
});

test('collect to map with return value', () => {
  interface Item {
    key: string;
    value: string;
  }
  function* getIterator() {
    yield { key: 'foo', value: 'bar' } satisfies Item;
    yield { key: 'bar', value: 'baz' } satisfies Item;
    yield { key: 'baz', value: 'foo' } satisfies Item;

    return 'Hello';
  }

  const iterator = getIterator();

  const [values, returns] = collect(
    iterator,
    map<string, Item>((value) => value.key),
  );

  expect(values).toStrictEqual(
    new Map<string, Item>([
      ['foo', { key: 'foo', value: 'bar' }],
      ['bar', { key: 'bar', value: 'baz' }],
      ['baz', { key: 'baz', value: 'foo' }],
    ]),
  );
  expect(returns).toBe('Hello');

  expectTypeOf(values).toEqualTypeOf<Map<string, Item>>();
  expectTypeOf(returns).toEqualTypeOf<string>();
});
