export interface Collection<T> {
  values(): Iterator<T>;
}

export type InferCollectionItem<C> = C extends Collection<infer T> ? T : never;

export interface Collector<C extends Collection<unknown>> {
  results: C;

  push(value: InferCollectionItem<C>): void;
}

export type InferCollectorCollection<C> =
  C extends Collector<infer Col> ? Col : never;
