export default class Dictionary<V> {
  #items: Record<string, V> = Object.create(null);
  #size = 0;

  hasKey(key: string): boolean {
    return Object.hasOwn(this.#items, key);
  }

  set(key: string, value: V): void {
    if (!this.hasKey(key)) {
      this.#size++;
    }
    this.#items[key] = value;
  }

  get(key: string): V | undefined {
    return this.#items[key];
  }

  remove(key: string): boolean {
    if (!this.hasKey(key)) {
      return false;
    }
    delete this.#items[key];
    this.#size--;
    return true;
  }

  clear(): void {
    this.#items = Object.create(null);
    this.#size = 0;
  }

  get size(): number {
    return this.#size;
  }

  isEmpty(): boolean {
    return this.#size === 0;
  }

  keys(): string[] {
    return Object.keys(this.#items);
  }

  values(): V[] {
    return Object.values(this.#items);
  }

  forEach(callback: (value: V, key: string) => void | boolean): void {
    for (const [key, value] of Object.entries(this.#items)) {
      if (callback(value, key) === false) {
        return;
      }
    }
  }
}
