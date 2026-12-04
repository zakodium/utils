export interface Collection<T> {
  values(): Iterator<T>;
}

export type InferCollectionItem<C> = C extends Collection<infer T> ? T : never;

export interface Consumer<C extends Collection<unknown>> {
  results: C;

  push(value: InferCollectionItem<C>): void;
}

export type InferConsumerCollection<C> =
  C extends Consumer<infer Col> ? Col : never;
