import type { Consumer } from './consume_consumers_types.ts';

/**
 * Default array consumer.
 * Similar behavior than `Iterator.prototype.toArray()`.
 */
export function array<T>(): Consumer<T[]> {
  const results: T[] = [];

  return {
    results,
    push(value) {
      results.push(value);
    },
  };
}

/**
 * Consumer of iterator to a Set.
 */
export function set<T>(): Consumer<Set<T>> {
  const results = new Set<T>();

  return {
    results,
    push(value) {
      results.add(value);
    },
  };
}

export function map<K, T>(computeKey: (value: T) => K): Consumer<Map<K, T>> {
  const results = new Map<K, T>();

  return {
    results,
    push(value) {
      const key = computeKey(value);
      results.set(key, value);
    },
  };
}
