import { array } from './collect_collectors.ts';
import type {
  Collection,
  Collector,
  InferCollectorCollection,
} from './collect_collectors_types.ts';

/**
 * Alternative to `.toArray()` if you need to get the return value of an iterator.
 * Or if you want to collect the iterator in another collection type, like Set / Map.
 * @param iterator - The iterator to collect.
 * @see {import('./collect_collectors.ts').array} - Array consumer
 * @see {import('./collect_collectors.ts').set} - Set consumer
 * @see {import('./collect_collectors.ts').map} - Map consumer
 * @returns tuple of consumed values and the return value of the iterator.
 */
export function collect<T, R>(
  iterator: Iterator<T, R>,
): [values: T[], returns: R];
/**
 * Alternative to `.toArray()` if you need to get the return value of an iterator.
 * Or if you want to collect the iterator in another collection type, like Set / Map.
 * @param iterator - The iterator to collect.
 * @param consumer - default to array consumer.
 * @see {import('./collect_collectors.ts').array} - Array consumer
 * @see {import('./collect_collectors.ts').set} - Set consumer
 * @see {import('./collect_collectors.ts').map} - Map consumer
 * @returns tuple of consumed values and the return value of the iterator.
 */
export function collect<T, R, C extends Collector<Collection<T>>>(
  iterator: Iterator<T, R>,
  consumer: C,
): [values: InferCollectorCollection<C>, returns: R];
export function collect<T, R, C extends Collector<Collection<T>> | undefined>(
  iterator: Iterator<T, R>,
  consumer?: C,
): [C extends undefined ? T[] : InferCollectorCollection<C>, R] {
  const finalConsumer = consumer ?? array();

  while (true) {
    const result = iterator.next();

    if (!result.done) {
      finalConsumer.push(result.value);
      continue;
    }

    return [
      finalConsumer.results as C extends undefined
        ? T[]
        : InferCollectorCollection<C>,
      result.value,
    ];
  }
}
