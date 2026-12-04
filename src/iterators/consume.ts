import { array } from './consume_consumers.ts';
import type {
  Collection,
  Consumer,
  InferConsumerCollection,
} from './consume_consumers_types.ts';

/**
 * Alternative to `.toArray()` if you need to get the return value of an iterator.
 * Or if you want to consume the iterator in another collection type, like Set / Map.
 * @param iterator
 * @param consumer - default to array consumer
 * @see {import('./consume_consumers.ts').array} - Array consumer
 * @see {import('./consume_consumers.ts').set} - Set consumer
 * @see {import('./consume_consumers.ts').map} - Map consumer
 * @returns tuple of consumed values and the return value of the iterator.
 */
export function consume<T, R>(
  iterator: Iterator<T, R>,
): [values: T[], returns: R];
export function consume<T, R, C extends Consumer<Collection<T>>>(
  iterator: Iterator<T, R>,
  consumer: C,
): [values: InferConsumerCollection<C>, returns: R];
export function consume<T, R, C extends Consumer<Collection<T>> | undefined>(
  iterator: Iterator<T, R>,
  consumer?: C,
): [C extends undefined ? T[] : InferConsumerCollection<C>, R] {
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
        : InferConsumerCollection<C>,
      result.value,
    ];
  }
}
