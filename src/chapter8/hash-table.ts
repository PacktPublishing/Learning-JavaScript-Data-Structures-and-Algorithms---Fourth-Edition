import { loseLoseIndex } from './hash-functions';

export default class HashTable<V> {
  #table: Array<V | undefined> = new Array(37);

  hash(key: string): number {
    return loseLoseIndex(key);
  }

  put(key: string, value: V): void {
    this.#table[this.hash(key)] = value;
  }

  get(key: string): V | undefined {
    return this.#table[this.hash(key)];
  }

  remove(key: string): boolean {
    const index = this.hash(key);
    if (!Object.hasOwn(this.#table, index)) {
      return false;
    }
    delete this.#table[index];
    return true;
  }

  toString(): string {
    return Object.keys(this.#table)
      .map(index => `{${index} => ${String(this.#table[Number(index)])}}`)
      .join('\n');
  }
}
