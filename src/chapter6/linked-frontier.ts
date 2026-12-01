export {};

type Location = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

interface SearchState {
  location: Location;
}

class FrontierNode {
  constructor(
    public state: SearchState,
    public next: FrontierNode | null = null,
  ) {}
}

const graph: Record<Location, Location[]> = {
  A: ['B', 'C'],
  B: ['D', 'E'],
  C: ['F'],
  D: [],
  E: ['F'],
  F: [],
};

function findPath(start: Location, goal: Location): Location[] | null {
  let frontierHead: FrontierNode | null = null;
  let frontierTail: FrontierNode | null = null;
  const predecessor = new Map<Location, Location | null>([[start, null]]);

  function enqueue(state: SearchState): void {
    const node = new FrontierNode(state);
    if (frontierTail === null) {
      frontierHead = node;
      frontierTail = node;
    } else {
      frontierTail.next = node;
      frontierTail = node;
    }
  }

  function dequeue(): SearchState | undefined {
    if (frontierHead === null) {
      return undefined;
    }
    const state = frontierHead.state;
    frontierHead = frontierHead.next;
    if (frontierHead === null) {
      frontierTail = null;
    }
    return state;
  }

  enqueue({ location: start });
  while (frontierHead !== null) {
    const current = dequeue();
    if (current === undefined) {
      break;
    }
    // Goal test
    if (current.location === goal) {
      const path: Location[] = [];
      let location: Location | null = goal;
      while (location !== null) {
        path.push(location);
        location = predecessor.get(location) ?? null;
      }
      return path.reverse();
    }
    for (const neighbor of graph[current.location]) {
      if (!predecessor.has(neighbor)) {
        predecessor.set(neighbor, current.location);
        enqueue({ location: neighbor });
      }
    }
  }
  return null;
}

console.log('A to F:', findPath('A', 'F'));
console.log('F to A:', findPath('F', 'A'));
