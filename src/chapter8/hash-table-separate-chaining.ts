import LinkedList from '../chapter6/linked-list';
import { loseLoseIndex } from './hash-functions';

type Entry<V> = { key: string; value: V };

export default class HashTableSeparateChaining<V> {
  #buckets: Array<LinkedList<Entry<V>> | undefined> = new Array(37);

  put(key: string, value: V): void {
    const index = loseLoseIndex(key, this.#buckets.length);
    const bucket = this.#buckets[index] ?? new LinkedList<Entry<V>>();
    this.#buckets[index] = bucket;

    const existing = bucket.find(entry => entry.key === key);
    if (existing === undefined) {
      bucket.append({ key, value });
    } else {
      existing.value = value;
    }
  }

  get(key: string): V | undefined {
    const index = loseLoseIndex(key, this.#buckets.length);
    return this.#buckets[index]?.find(entry => entry.key === key)?.value;
  }

  remove(key: string): boolean {
    const index = loseLoseIndex(key, this.#buckets.length);
    const bucket = this.#buckets[index];
    if (bucket === undefined || bucket.remove(entry => entry.key === key) === undefined) {
      return false;
    }
    if (bucket.isEmpty()) {
      this.#buckets[index] = undefined;
    }
    return true;
  }

  occupiedBuckets(): Array<{ index: number; keys: string[] }> {
    const occupied = [];
    for (const [index, bucket] of this.#buckets.entries()) {
      if (bucket !== undefined) {
        occupied.push({ index, keys: bucket.toArray().map(entry => entry.key) });
      }
    }
    return occupied;
  }
}
