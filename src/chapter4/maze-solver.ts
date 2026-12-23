type Cell = 'S' | 'G' | 0 | 1;
type Position = readonly [row: number, column: number];

interface SearchState {
  row: number;
  column: number;
  path: Position[];
}

function solveMaze(grid: Cell[][]): Position[] | null {
  const rows = grid.length;
  const columns = grid[0]?.length ?? 0;
  if (columns === 0 || grid.some(row => row.length !== columns)) return null;

  const startRow = grid.findIndex(row => row.includes('S'));
  const startColumn = grid[startRow]?.indexOf('S') ?? -1;
  if (startColumn === -1) return null;

  const stack: SearchState[] = [];
  const visited = new Set<string>();
  const directions: Position[] = [
    [0, 1],  // right
    [1, 0],  // down
    [0, -1], // left
    [-1, 0], // up
  ];
  stack.push({ row: startRow, column: startColumn, path: [[startRow, startColumn]] });

  while (stack.length > 0) {
    const current = stack.pop();
    if (current === undefined) break;
    const { row, column, path } = current;
    const key = `${row},${column}`;
    if (visited.has(key)) continue;
    visited.add(key);

    if (grid[row]?.[column] === 'G') return path;

    for (const [rowChange, columnChange] of directions) {
      const nextRow = row + rowChange;
      const nextColumn = column + columnChange;
      const insideMaze = nextRow >= 0 && nextRow < rows
        && nextColumn >= 0 && nextColumn < columns;
      if (!insideMaze) continue;
      const nextKey = `${nextRow},${nextColumn}`;
      const isWall = grid[nextRow]?.[nextColumn] === 1;
      if (!isWall && !visited.has(nextKey)) {
        stack.push({
          row: nextRow,
          column: nextColumn,
          path: [...path, [nextRow, nextColumn]],
        });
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
  const solution = solveMaze(maze);
  console.log('Path:', JSON.stringify(solution));
  // [[0,0],[0,1],[1,1],[2,1],[2,2],[2,3],[3,3]]
  console.log('Moves:', solution === null ? 'No route' : solution.length - 1);

  const route = new Set((solution ?? []).map(([row, column]) => `${row},${column}`));
  console.log('Route (*), walls (#), open cells (.):');
  console.log(maze.map((line, row) => line.map((cell, column) => {
    if (cell === 'S' || cell === 'G') return cell;
    if (cell === 1) return '#';
    return route.has(`${row},${column}`) ? '*' : '.';
  }).join(' ')).join('\n'));
  console.log('Unreachable goal:', solveMaze([['S', 1, 'G']])); // null
  console.log('Empty maze:', solveMaze([]));                  // null
})();
