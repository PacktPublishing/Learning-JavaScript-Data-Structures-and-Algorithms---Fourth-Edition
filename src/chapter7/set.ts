export default class MySet {
  #items: Partial<Record<string, true>> = Object.create(null);
  #size = 0;

  constructor(values: Iterable<string> = []) {
    this.addAll(values);
  }

  #checkValue(value: unknown): void {
    if (typeof value !== 'string') throw new TypeError('MySet stores strings only');
  }

  has(value: string): boolean {
    this.#checkValue(value);
    return Object.hasOwn(this.#items, value);
  }

  add(value: string): boolean {
    if (this.has(value)) return false;
    this.#items[value] = true;
    this.#size++;
    return true;
  }

  addAll(values: Iterable<string>): void {
    for (const value of values) this.add(value);
  }

  delete(value: string): boolean {
    if (!this.has(value)) return false;
    delete this.#items[value];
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

  getSizeWithoutSizeProperty(): number {
    let count = 0;
    for (const key in this.#items) {
      if (Object.hasOwn(this.#items, key)) count++;
    }
    return count;
  }

  isEmpty(): boolean {
    return this.#size === 0;
  }

  values(): string[] {
    return Object.keys(this.#items);
  }

  union(otherSet: MySet): MySet {
    const result = new MySet(this.values());
    result.addAll(otherSet.values());
    return result;
  }

  intersectionSimple(otherSet: MySet): MySet {
    const result = new MySet();
    for (const value of this.values()) {
      if (otherSet.has(value)) result.add(value);
    }
    return result;
  }

  intersection(otherSet: MySet): MySet {
    const result = new MySet();
    const [smaller, larger] = this.size <= otherSet.size
      ? [this, otherSet] : [otherSet, this];
    for (const value of smaller.values()) {
      if (larger.has(value)) result.add(value);
    }
    return result;
  }

  difference(otherSet: MySet): MySet {
    const result = new MySet();
    for (const value of this.values()) {
      if (!otherSet.has(value)) result.add(value);
    }
    return result;
  }

  isSubsetOf(otherSet: MySet): boolean {
    if (this.size > otherSet.size) return false;
    return this.values().every((value) => otherSet.has(value));
  }

  isSupersetOf(otherSet: MySet): boolean {
    return otherSet.isSubsetOf(this);
  }
}
