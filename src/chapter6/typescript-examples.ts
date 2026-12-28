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

  append(value: T): DoublyLinkedNode<T> {
    const node = new DoublyLinkedNode(value, this.tail);
    if (this.tail === null) {
      this.head = node;
    } else {
      this.tail.next = node;
    }
    this.tail = node;
    this.length += 1;
    return node;
  }

  // The node must still belong to this list and have intact links.
  removeNode(node: DoublyLinkedNode<T>): T {
    if (node.previous !== null) {
      node.previous.next = node.next;
    } else {
      this.head = node.next;
    }
    if (node.next !== null) {
      node.next.previous = node.previous;
    } else {
      this.tail = node.previous;
    }
    node.previous = null;
    node.next = null;
    this.length -= 1;
    return node.value;
  }

  removeFirst(): T | undefined {
    if (this.head === null) {
      return undefined;
    }
    return this.removeNode(this.head);
  }

  removeLast(): T | undefined {
    if (this.tail === null) {
      return undefined;
    }
    return this.removeNode(this.tail);
  }

  first(): T | undefined {
    return this.head?.value;
  }

  last(): T | undefined {
    return this.tail?.value;
  }

  nextNode(node: DoublyLinkedNode<T>): DoublyLinkedNode<T> | null {
    return node.next;
  }

  previousNode(node: DoublyLinkedNode<T>): DoublyLinkedNode<T> | null {
    return node.previous;
  }
}

const playlist = new DoublyLinkedList<string>();
const firstTrack = playlist.append('Florida!!!');
const secondTrack = playlist.append("The Bard's Song");
playlist.append('Nothing Else Matters');
let current = firstTrack;
console.log('Playing:', current.value);
current = playlist.nextNode(current) ?? current;
console.log('Next:', current.value);
current = playlist.previousNode(current) ?? current;
console.log('Previous:', current.value);
playlist.removeNode(secondTrack);
current = playlist.nextNode(current) ?? current;
console.log('Next after removal:', current.value);
console.log('Playlist size:', playlist.size);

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
console.log(workers.values(6));
