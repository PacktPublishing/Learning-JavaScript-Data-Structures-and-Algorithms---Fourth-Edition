type Bounce<T> =
  | { done: true; value: T }
  | { done: false; next: () => Bounce<T> };

type SearchChoice = 'dead end' | 'goal' | readonly SearchChoice[];

function understandRecursion(answers: readonly string[], index = 0): boolean {
  const answer = answers[index];
  if (answer === undefined) {
    console.log('No answers left.');
    return false;
  }
  console.log(`Do you understand recursion? (y/n) ${answer}`);
  const normalized = answer.trim().toLowerCase();
  if (normalized === 'y' || normalized === 'yes') {
    console.log('Excellent! You have grasped recursion.');
    return true;
  }
  console.log("Let's try again...");
  return understandRecursion(answers, index + 1);
}
console.log(understandRecursion(['n', 'no', 'not yet', 'y']));

function factorialIterative(number: number): number | undefined {
  if (!Number.isInteger(number) || number < 0 || number > 18) return undefined;
  let total = 1;
  for (let n = number; n > 1; n--) total *= n;
  return total;
}
function factorialRecursive(number: number): number | undefined {
  if (!Number.isInteger(number) || number < 0 || number > 18) return undefined;
  const calculate = (n: number): number => {
    if (n === 0 || n === 1) return 1;
    return n * calculate(n - 1);
  };
  return calculate(number);
}
console.table([0, 1, 5, -1, 2.5].map(n => ({
  n, iterative: factorialIterative(n), recursive: factorialRecursive(n)
})));

function factorialTraced(number: number, showNativeTrace = false): number | undefined {
  if (!Number.isInteger(number) || number < 0 || number > 18) return undefined;
  const calculate = (n: number, depth: number): number => {
    const indent = '  '.repeat(depth);
    console.log(`${indent}call calculate(${n})`);
    if (showNativeTrace && n <= 1) console.trace(`Base case at value = ${n}`);
    const result = n <= 1 ? 1 : n * calculate(n - 1, depth + 1);
    console.log(`${indent}return ${result}`);
    return result;
  };
  return calculate(number, 0);
}
console.log('5! =', factorialTraced(5));

function factorialTail(n: bigint): bigint {
  if (typeof n !== 'bigint') throw new TypeError('Input must be a bigint');
  if (n < 0n) throw new RangeError('Input must be non-negative');
  const helper = (remaining: bigint, accumulator: bigint): bigint => {
    if (remaining <= 1n) return accumulator;
    return helper(remaining - 1n, accumulator * remaining);
  };
  return helper(n, 1n);
}
console.log('5! =', factorialTail(5n).toString());
console.log('25! (exact) =', factorialTail(25n).toString());

function trampoline<T>(step: Bounce<T>): T {
  while (!step.done) {
    step = step.next();
  }
  return step.value;
}

function factorialStep(n: bigint, accumulator = 1n): Bounce<bigint> {
  if (typeof n !== 'bigint') throw new TypeError('Input must be a bigint');
  if (n < 0n) throw new RangeError('Input must be nonnegative');
  if (n <= 1n) return { done: true, value: accumulator };

  return {
    done: false,
    next: () => factorialStep(n - 1n, accumulator * n),
  };
}

const factorialBounced = (n: bigint) => trampoline(factorialStep(n));
console.log('5! =', factorialBounced(5n).toString());
console.log('Digits in 20000!:', factorialBounced(20_000n).toString().length);

function validateFibonacciInput(n: number): void {
  if (!Number.isInteger(n) || n < 0 || n > 78) {
    throw new RangeError('Expected an integer from 0 through 78');
  }
}
function fibonacciIterative(n: number): number {
  validateFibonacciInput(n);
  if (n < 2) return n;
  let prevPrev = 0;
  let prev = 1;
  for (let i = 2; i <= n; i++) {
    const current = prev + prevPrev;
    prevPrev = prev;
    prev = current;
  }
  return prev;
}
console.log(Array.from({ length: 10 }, (_, n) => fibonacciIterative(n)));

function fibonacciRecursive(n: number): number {
  validateFibonacciInput(n);
  const calculate = (value: number): number => {
    if (value < 2) return value;
    return calculate(value - 1) + calculate(value - 2);
  };
  return calculate(n);
}
console.log('F(5) =', fibonacciRecursive(5));
console.log('F(10) =', fibonacciRecursive(10));

function fibonacciMemoization(n: number): number {
  validateFibonacciInput(n);
  const memo: Array<number | undefined> = [0, 1];
  const calculate = (value: number): number => {
    const cached = memo[value];
    if (cached !== undefined) return cached;
    memo[value] = calculate(value - 1) + calculate(value - 2);
    return memo[value];
  };
  return calculate(n);
}
console.table([0, 1, 5, 10, 20].map(n => ({
  n, iterative: fibonacciIterative(n),
  recursive: fibonacciRecursive(n), memoized: fibonacciMemoization(n)
})));
console.log('F(40), memoized:', fibonacciMemoization(40));

function isPowerOfTwo(n: number): boolean {
  if (!Number.isInteger(n) || n <= 0) return false;
  if (n === 1) return true;
  if (n % 2 !== 0) return false;
  return isPowerOfTwo(n / 2);
}
console.table([1, 16, 18, 0, -2, 2.5].map(n => ({ n, result: isPowerOfTwo(n) })));

function findGoal(choices: readonly SearchChoice[]): boolean {
  for (const choice of choices) {
    if (choice === 'goal') return true;
    if (typeof choice !== 'string' && findGoal(choice)) return true;
  }
  return false;
}

console.log('Nested goal:', findGoal(['dead end', ['dead end', ['goal']]]));
console.log('No goal:', findGoal(['dead end', []]));
