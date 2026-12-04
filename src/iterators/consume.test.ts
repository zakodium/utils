import { expect, expectTypeOf, test } from 'vitest';

import { consume } from './consume.ts';
import { map, set } from './consume_consumers.ts';
import { sequence } from './sequence.ts';

test('default consume array', () => {
  const iterator = sequence().take(5);

  expect(consume(iterator)).toStrictEqual([[0, 1, 2, 3, 4], undefined]);

  expectTypeOf(consume(iterator)).toEqualTypeOf<
    [values: number[], undefined]
  >();
});

test('consume to set', () => {
  const iterator = sequence(1, 0).take(5);

  expect(consume(iterator, set<number>())).toStrictEqual([
    new Set([1]),
    undefined,
  ]);

  expectTypeOf(consume(iterator, set<number>())).toEqualTypeOf<
    [values: Set<number>, undefined]
  >();
});

test('consume to map with return value', () => {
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

  const [values, returns] = consume(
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
