export {};

class DoublyLinkedNode<T> {
  constructor(
    public value: T,
    public previous: DoublyLinkedNode<T> | null = null,
    public next: DoublyLinkedNode<T> | null = null,
  ) {}
}

class DoublyLinkedList<T> {
  private head: DoublyLinkedNode<T> | null = null;
  private tail: DoublyLinkedNode<T> | null = null;
  private length = 0;

  get size(): number {
    return this.length;
  }

  append(value: T): void {
    const node = new DoublyLinkedNode(value, this.tail);
    if (this.tail === null) {
      this.head = node;
    } else {
      this.tail.next = node;
    }
    this.tail = node;
    this.length += 1;
  }

  removeFirst(): T | undefined {
    if (this.head === null) {
      return undefined;
    }
    const value = this.head.value;
    this.head = this.head.next;
    if (this.head === null) {
      this.tail = null;
    } else {
      this.head.previous = null;
    }
    this.length -= 1;
    return value;
  }

  removeLast(): T | undefined {
    if (this.tail === null) {
      return undefined;
    }
    const value = this.tail.value;
    this.tail = this.tail.previous;
    if (this.tail === null) {
      this.head = null;
    } else {
      this.tail.next = null;
    }
    this.length -= 1;
    return value;
  }

  first(): T | undefined {
    return this.head?.value;
  }

  last(): T | undefined {
    return this.tail?.value;
  }
}

const playlist = new DoublyLinkedList<string>();
playlist.append('Come Together');
playlist.append('Hey Jude');
playlist.append('Let It Be');
console.log('First and last:', playlist.first(), playlist.last());
console.log('Removed first:', playlist.removeFirst());
console.log('Removed last:', playlist.removeLast());
console.log('Remaining track:', playlist.first());

class CircularNode<T> {
  next: CircularNode<T>;
  constructor(public value: T) {
    this.next = this;
  }
}

class CircularList<T> {
  private tail: CircularNode<T> | null = null;
  append(value: T): void {
    const node = new CircularNode(value);
    if (this.tail === null) {
      this.tail = node;
    } else {
      node.next = this.tail.next;
      this.tail.next = node;
      this.tail = node;
    }
  }

  values(limit: number): T[] {
    if (!Number.isInteger(limit) || limit < 0 || limit > 0xffffffff) {
      throw new RangeError('Limit must be a valid array length');
    }
    if (this.tail === null || limit === 0) {
      return [];
    }
    const result: T[] = [];
    let current = this.tail.next;
    for (let count = 0; count < limit; count += 1) {
      result.push(current.value);
      current = current.next;
    }
    return result;
  }
}

const workers = new CircularList<string>();
workers.append('vision-worker');
workers.append('language-worker');
workers.append('review-worker');
console.log('Six turns:', workers.values(6));
