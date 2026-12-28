class LinkedListNode<T> {
  constructor(
    public value: T,
    public next: LinkedListNode<T> | null = null,
  ) {}
}

export default class LinkedList<T> {
  private head: LinkedListNode<T> | null = null;
  private tail: LinkedListNode<T> | null = null;
  private length = 0;

  get size(): number {
    return this.length;
  }

  isEmpty(): boolean {
    return this.length === 0;
  }

  prepend(value: T): LinkedListNode<T> {
    const node = new LinkedListNode(value, this.head);
    this.head = node;
    if (this.tail === null) {
      this.tail = node;
    }
    this.length += 1;
    return node;
  }

  append(value: T): LinkedListNode<T> {
    const node = new LinkedListNode(value);
    if (this.tail === null) {
      this.head = node;
    } else {
      this.tail.next = node;
    }
    this.tail = node;
    this.length += 1;
    return node;
  }

  first(): T | undefined {
    return this.head?.value;
  }

  removeFirst(): T | undefined {
    if (this.head === null) {
      return undefined;
    }
    const removedValue = this.head.value;
    this.head = this.head.next;
    if (this.head === null) {
      this.tail = null;
    }
    this.length -= 1;
    return removedValue;
  }

  find(predicate: (value: T) => boolean): T | undefined {
    let current = this.head;
    while (current !== null) {
      if (predicate(current.value)) {
        return current.value;
      }
      current = current.next;
    }
    return undefined;
  }

  remove(predicate: (value: T) => boolean): T | undefined {
    if (this.head === null) {
      return undefined;
    }
    if (predicate(this.head.value)) {
      return this.removeFirst();
    }
    let previous = this.head;
    let current = this.head.next;
    while (current !== null) {
      if (predicate(current.value)) {
        previous.next = current.next;
        if (current === this.tail) {
          this.tail = previous;
        }
        this.length -= 1;
        return current.value;
      }
      previous = current;
      current = current.next;
    }
    return undefined;
  }

  // The node must still belong to this list and have intact links.
  insertAfter(node: LinkedListNode<T>, value: T): LinkedListNode<T> {
    const newNode = new LinkedListNode(value, node.next);
    node.next = newNode;
    if (this.tail === node) {
      this.tail = newNode;
    }
    this.length += 1;
    return newNode;
  }

  clear(): void {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  toArray(): T[] {
    const values: T[] = [];
    let current = this.head;
    while (current !== null) {
      values.push(current.value);
      current = current.next;
    }
    return values;
  }
}
