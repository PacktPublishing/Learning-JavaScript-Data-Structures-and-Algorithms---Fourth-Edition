type Cell = 'S' | 'G' | 0 | 1;
type Position = readonly [row: number, column: number];

interface SearchState {
  position: Position;
  parentIndex: number | null;
}

function solveMazeWithBfs(grid: Cell[][]): Position[] | null {
  const columns = grid[0]?.length ?? 0;
  if (columns === 0 || grid.some(row => row.length !== columns)) {
    return null;
  }

  const startRow = grid.findIndex(row => row.includes('S'));
  const startColumn = grid[startRow]?.indexOf('S') ?? -1;
  if (startColumn === -1) {
    return null;
  }

  const queue: SearchState[] = [{ position: [startRow, startColumn], parentIndex: null }];
  const visited = new Set([`${startRow},${startColumn}`]);
  const directions: Position[] = [[0, 1], [1, 0], [0, -1], [-1, 0]];

  for (let head = 0; head < queue.length; head += 1) {
    const current = queue[head];
    if (current === undefined) {
      break;
    }

    const [row, column] = current.position;
    if (grid[row]?.[column] === 'G') {
      const path: Position[] = [];
      let state: SearchState | undefined = current;
      while (state !== undefined) {
        path.push(state.position);
        state = state.parentIndex === null ? undefined : queue[state.parentIndex];
      }
      return path.reverse();
    }

    for (const [rowChange, columnChange] of directions) {
      const nextRow = row + rowChange;
      const nextColumn = column + columnChange;
      const nextCell = grid[nextRow]?.[nextColumn];
      if (nextCell === undefined || nextCell === 1) {
        continue;
      }

      const key = `${nextRow},${nextColumn}`;
      if (!visited.has(key)) {
        visited.add(key);
        queue.push({ position: [nextRow, nextColumn], parentIndex: head });
      }
    }
  }

  return null;
}

(() => {
  const maze: Cell[][] = [
    ['S', 0, 1, 0],
    [1, 0, 1, 0],
    [0, 0, 0, 0],
    [0, 1, 1, 'G'],
  ];
  const path = solveMazeWithBfs(maze);
  console.log('Shortest path:', JSON.stringify(path));
  console.log('Moves:', path === null ? 'No route' : path.length - 1);

  const twoRoutes: Cell[][] = [
    ['S', 0, 'G'],
    [0, 0, 0],
  ];
  console.log('Shortest of two routes:', JSON.stringify(solveMazeWithBfs(twoRoutes)));
  console.log('Unreachable goal:', solveMazeWithBfs([['S', 1, 'G']]));
})();
