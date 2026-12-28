export {};

type SearchLocation = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

class FrontierNode {
  constructor(
    public location: SearchLocation,
    public next: FrontierNode | null = null,
  ) {}
}

const graph: Record<SearchLocation, SearchLocation[]> = {
  A: ['B', 'C'],
  B: ['D', 'E'],
  C: ['F'],
  D: [],
  E: ['F'],
  F: [],
};

class Frontier {
  private head: FrontierNode | null = null;
  private tail: FrontierNode | null = null;
  enqueue(location: SearchLocation): void {
    const node = new FrontierNode(location);
    if (this.tail === null) {
      this.head = node;
      this.tail = node;
    } else {
      this.tail.next = node;
      this.tail = node;
    }
  }

  dequeue(): SearchLocation | undefined {
    if (this.head === null) {
      return undefined;
    }
    const location = this.head.location;
    this.head = this.head.next;
    if (this.head === null) {
      this.tail = null;
    }
    return location;
  }

  isEmpty(): boolean {
    return this.head === null;
  }
}

function reconstructPath(
  goal: SearchLocation,
  predecessors: Map<SearchLocation, SearchLocation | null>,
): SearchLocation[] {
  const path: SearchLocation[] = [];
  let current: SearchLocation | null = goal;
  while (current !== null) {
    path.push(current);
    current = predecessors.get(current) ?? null;
  }

  return path.reverse();
}

function findPath(
  start: SearchLocation,
  goal: SearchLocation,
): SearchLocation[] | null {
  const frontier = new Frontier();
  const predecessors = new Map<SearchLocation, SearchLocation | null>();
  frontier.enqueue(start);
  predecessors.set(start, null);
  while (!frontier.isEmpty()) {
    const current = frontier.dequeue();
    if (current === undefined) {
      break;
    }
    if (current === goal) {
      return reconstructPath(current, predecessors);
    }
    for (const neighbor of graph[current]) {
      if (!predecessors.has(neighbor)) {
        predecessors.set(neighbor, current);
        frontier.enqueue(neighbor);
      }
    }
  }

  return null;
}

console.log(findPath('A', 'F'));
console.log(findPath('F', 'A'));
