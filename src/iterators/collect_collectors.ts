import type { Collector } from './collect_collectors_types.ts';

/**
 * Default array collector.
 * Similar behavior than `Iterator.prototype.toArray()`.
 * @returns - An array `Collector`.
 */
export function array<T>(): Collector<T[]> {
  const results: T[] = [];

  return {
    results,
    push(value) {
      results.push(value);
    },
  };
}

/**
 * Collector of iterator to a Set.
 * @returns - A set `Collector`.
 */
export function set<T>(): Collector<Set<T>> {
  const results = new Set<T>();

  return {
    results,
    push(value) {
      results.add(value);
    },
  };
}

/**
 * Collector of iterator to a Map.
 * @param computeKey - Callback to build key from value.
 * @returns - A map `Collector`
 */
export function map<K, T>(computeKey: (value: T) => K): Collector<Map<K, T>> {
  const results = new Map<K, T>();

  return {
    results,
    push(value) {
      const key = computeKey(value);
      results.set(key, value);
    },
  };
}
