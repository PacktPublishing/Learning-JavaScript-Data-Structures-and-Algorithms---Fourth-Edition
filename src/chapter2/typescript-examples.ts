// Linear search and best and worst cases
(() => {
  function linearSearch(arr: number[], target: number) {
    let checks = 0;
    for (let i = 0; i < arr.length; i++) {
      checks++;
      if (arr[i] === target) return { index: i, checks };
    }
    return { index: -1, checks };
  }

  const small = Array.from({ length: 10 }, (_, i) => i + 1);
  const large = Array.from({ length: 100 }, (_, i) => i + 1);
  console.log('search in n=10:', linearSearch(small, 10));
  console.log('search in n=100:', linearSearch(large, 100));
  console.log('first element:', linearSearch(large, 1));
  console.log('absent target:', linearSearch(large, 0));
})();

// Common time complexities
(() => {
  // O(1)
  function getFirstElement<T>(arr: T[]): T | undefined {
    return arr[0];
  }

  // O(log n)
  function binarySearch(sortedArr: number[], target: number) {
    let left = 0;
    let right = sortedArr.length - 1;
    let steps = 0;
    while (left <= right) {
      steps++;
      const mid = Math.floor((left + right) / 2);
      if (sortedArr[mid] === target) return { index: mid, steps };
      if (sortedArr[mid] < target) left = mid + 1;
      else right = mid - 1;
    }
    return { index: -1, steps };
  }

  // O(n)
  function findMax(arr: number[]) {
    let max = -Infinity;
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] > max) max = arr[i];
    }
    return max;
  }

  // O(n^2)
  function hasDuplicates(arr: number[]) {
    for (let i = 0; i < arr.length; i++) {
      for (let j = i + 1; j < arr.length; j++) {
        if (arr[i] === arr[j]) return true;
      }
    }
    return false;
  }

  const data = [3, 1, 4, 7, 2, 9, 5];
  const sorted = [1, 2, 3, 4, 5, 7, 9];
  console.log('O(1) getFirstElement:', getFirstElement(data));
  console.log('O(log n) binarySearch:', binarySearch(sorted, 7));
  console.log('binary search with absent target:', binarySearch(sorted, 6));
  console.log('O(n) findMax:', findMax(data));
  console.log('hasDuplicates with a match:', hasDuplicates([1, 2, 3, 2]));
  console.log('hasDuplicates without a match:', hasDuplicates(sorted));
})();

// Subset and permutation traversal
(() => {
  function listSubsets<T>(items: T[]): T[][] {
    const subsets: T[][] = [];
    const current: T[] = [];

    function visit(index: number): void {
      if (index === items.length) {
        subsets.push([...current]);
        return;
      }

      visit(index + 1);
      current.push(items[index]);
      visit(index + 1);
      current.pop();
    }

    visit(0);
    return subsets;
  }

  function countPermutations<T>(items: T[]): number {
    const order = [...items];
    let count = 0;

    function swap(first: number, second: number): void {
      const value = order[first];
      order[first] = order[second];
      order[second] = value;
    }

    function visit(position: number): void {
      if (position === order.length) {
        count++;
        return;
      }

      for (let i = position; i < order.length; i++) {
        swap(position, i);
        visit(position + 1);
        swap(position, i);
      }
    }

    visit(0);
    return count;
  }

  const items = ['A', 'B', 'C'];
  const subsets = listSubsets(items);
  console.log('Subsets:', subsets.map(subset => '{' + subset.join(', ') + '}').join(' '));
  console.log('Subset count:', subsets.length);
  console.log('Permutation visits:', countPermutations(items));
})();

// Comparing growth rates
(() => {
  function factorial(n: bigint): bigint {
    let result = 1n;
    for (let factor = 2n; factor <= n; factor++) {
      result *= factor;
    }
    return result;
  }

  function formatCount(value: bigint): string {
    const digits = value.toString();
    if (digits.length <= 7) return digits;

    const rounded = Number(digits.slice(0, 4)) / 1000;
    return rounded.toPrecision(3) + 'e+' + (digits.length - 1);
  }

  const sizes = [10, 20, 50, 100, 1000];
  console.table(sizes.map(n => ({
    'Input size': n,
    '1': 1,
    'log₂ n': Math.round(Math.log2(n)),
    'n': n,
    'n log₂ n': Math.round(n * Math.log2(n)),
    'n²': n * n,
    '2ⁿ': formatCount(2n ** BigInt(n)),
    'n!': formatCount(factorial(BigInt(n)))
  })), ['Input size', '1', 'log₂ n', 'n', 'n log₂ n', 'n²', '2ⁿ', 'n!']);
})();

// Working and output space
(() => {
  // O(1) auxiliary space
  function sumArray(arr: number[]): number {
    let total = 0;
    for (let i = 0; i < arr.length; i++) total += arr[i];
    return total;
  }

  // O(n) output space
  function copyArray<T>(arr: T[]): T[] {
    const copy = [];
    for (let i = 0; i < arr.length; i++) copy.push(arr[i]);
    return copy;
  }

  // O(log n) worst-case call stack. Each call passes index bounds.
  function recursiveBinarySearch(arr: number[], target: number, left = 0, right = arr.length - 1): number {
    if (left > right) return -1;

    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) return recursiveBinarySearch(arr, target, mid + 1, right);
    return recursiveBinarySearch(arr, target, left, mid - 1);
  }

  const sample = [1, 2, 3, 4, 5];
  console.log('O(1) sumArray:', sumArray(sample));
  console.log('O(n) output from copyArray:', copyArray(sample));
  console.log('recursive binary search:', recursiveBinarySearch(sample, 5));
})();

// Counting the cost of creating pairs
(() => {
  function createPairs<T>(arr: T[]) {
    const pairs: [T, T][] = [];
    let pushes = 0;

    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length; j++) {
        pairs.push([arr[i], arr[j]]);
        pushes++;
      }
    }

    return { pairs, pushes };
  }

  for (const arr of [[1, 2], [1, 2, 3, 4]]) {
    const result = createPairs(arr);
    console.log('input length:', arr.length);
    console.log('pairs length:', result.pairs.length);
    console.log('push operations:', result.pushes);
  }
})();

// Time and space tradeoffs
(() => {
  // Baseline O(n × m) for two nonempty arrays
  function hasCommonElementsQuadratic(a: number[], b: number[]) {
    for (let i = 0; i < a.length; i++) {
      for (let j = 0; j < b.length; j++) {
        if (a[i] === b[j]) return true;
      }
    }
    return false;
  }

  // Optimized average O(n + m) using a Set
  function hasCommonElementsLinear(a: number[], b: number[]) {
    const seen = new Set(a);
    for (const value of b) {
      if (seen.has(value)) return true;
    }
    return false;
  }

  const a = [1, 3, 5, 7, 9];
  const b = [2, 4, 6, 8, 9];
  console.log('quadratic:', hasCommonElementsQuadratic(a, b));
  console.log('linear with Set:', hasCommonElementsLinear(a, b));

  const disjoint = [2, 4, 6, 8];
  console.log('nested loops, no match:', hasCommonElementsQuadratic(a, disjoint));
  console.log('Set, no match:', hasCommonElementsLinear(a, disjoint));
})();

// Exercises
(() => {
  const isEven = (array: unknown[]) => array.length % 2 === 0;

  function calculateSum(array: number[]) {
    let sum = 0;
    for (let i = 0; i < array.length; i++) {
      sum += array[i];
    }
    return sum;
  }

  function hasCommonElements(array1: number[], array2: number[]) {
    for (let i = 0; i < array1.length; i++) {
      for (let j = 0; j < array2.length; j++) {
        if (array1[i] === array2[j]) return true;
      }
    }
    return false;
  }

  function getOddNumbers(array: number[]) {
    const oddNumbers = [];
    for (let i = 0; i < array.length; i++) {
      if (array[i] % 2 !== 0) {
        oddNumbers.push(array[i]);
      }
    }
    return oddNumbers;
  }

  const demo = [1, 2, 3, 4, 5, 6, 7];
  console.log('isEven:', isEven(demo));
  console.log('calculateSum:', calculateSum(demo));
  console.log('hasCommonElements:', hasCommonElements([1, 3, 5], [2, 4, 5]));
  console.log('getOddNumbers:', getOddNumbers(demo));
})();
