import { loseLoseIndex } from './hash-functions';

type Entry<V> = { key: string; value: V };

export default class HashTableLinearProbing<V> {
  #slots: Array<Entry<V> | undefined>;

  constructor(capacity = 37) {
    if (!Number.isInteger(capacity) || capacity < 1 || capacity > 0xffffffff) {
      throw new RangeError('Capacity must be a positive array length');
    }
    this.#slots = new Array(capacity);
  }

  #probe(key: string): { index: number; found: boolean } | undefined {
    const capacity = this.#slots.length;
    const home = loseLoseIndex(key, capacity);

    for (let offset = 0; offset < capacity; offset++) {
      const index = (home + offset) % capacity;
      const entry = this.#slots[index];
      if (entry === undefined) {
        return { index, found: false };
      }
      if (entry.key === key) {
        return { index, found: true };
      }
    }
    return undefined;
  }

  put(key: string, value: V): void {
    const slot = this.#probe(key);
    if (slot === undefined) {
      throw new RangeError('Hash table is full');
    }
    this.#slots[slot.index] = { key, value };
  }

  get(key: string): V | undefined {
    const slot = this.#probe(key);
    return slot?.found ? this.#slots[slot.index]?.value : undefined;
  }

  remove(key: string): boolean {
    const slot = this.#probe(key);
    if (!slot?.found) {
      return false;
    }
    this.#slots[slot.index] = undefined;
    this.#closeGap(slot.index);
    return true;
  }

  #closeGap(hole: number): void {
    const capacity = this.#slots.length;
    let index = (hole + 1) % capacity;

    for (let scanned = 0; scanned < capacity - 1; scanned++) {
      const entry = this.#slots[index];
      if (entry === undefined) {
        return;
      }

      const home = loseLoseIndex(entry.key, capacity);
      const distanceToHole = (hole - home + capacity) % capacity;
      const distanceToEntry = (index - home + capacity) % capacity;
      if (distanceToHole < distanceToEntry) {
        this.#slots[hole] = entry;
        this.#slots[index] = undefined;
        hole = index;
      }
      index = (index + 1) % capacity;
    }
  }

  slotOf(key: string): number | undefined {
    const slot = this.#probe(key);
    return slot?.found ? slot.index : undefined;
  }
}
