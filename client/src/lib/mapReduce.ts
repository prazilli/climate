/**
 * A simple MapReduce implementation for client-side data processing.
 * 
 * This follows the standard MapReduce paradigm:
 * 1. Map: Process input data into key/value pairs
 * 2. Shuffle: Group values by key (handled internally by the framework)
 * 3. Reduce: Process grouped values to produce a final result
 */

export interface KeyValue<K, V> {
  key: K;
  value: V;
}

/**
 * Generic MapReduce function
 * @param input Array of input items
 * @param mapFunction Function to map an input item to zero or more key/value pairs
 * @param reduceFunction Function to reduce a list of values for a key into a single result
 * @returns A Map of keys to reduced results
 */
export function mapReduce<T, K, V, R>(
  input: T[],
  mapFunction: (item: T) => KeyValue<K, V>[],
  reduceFunction: (key: K, values: V[]) => R
): Map<K, R> {
  // 1. Map Phase
  const intermediateState = new Map<K, V[]>();

  input.forEach(item => {
    const emitted = mapFunction(item);
    emitted.forEach(({ key, value }) => {
      if (!intermediateState.has(key)) {
        intermediateState.set(key, []);
      }
      intermediateState.get(key)!.push(value);
    });
  });

  // 2. Reduce Phase (Shuffle is implicit in the Map accessing the Map structure)
  const finalResults = new Map<K, R>();

  intermediateState.forEach((values, key) => {
    const result = reduceFunction(key, values);
    finalResults.set(key, result);
  });

  return finalResults;
}
