/**
 * Iterator consommation helper.
 * Pick and return next iteration result as a tuple.
 * @param iterator - The iterator to consume for an item.
 * @returns - [value, false] when there is next iteration, [undefined, true] when the iteration is ended.
 */
export function next<T>(iterator: Iterator<T>): [T | undefined, boolean] {
  const result = iterator.next();

  if (!result.done) return [result.value, false] as const;
  return [undefined, true] as const;
}
