import Stack from "./stack";

const stack = new Stack<number>();
stack.push(10);
stack.push(20);
stack.push(30);
console.log(stack.toString()); // 10, 20, 30

console.log(stack.peek()); // 30
console.log(stack.toString()); // 10, 20, 30

console.log(stack.pop()); // 30
console.log(stack.toString()); // 10, 20
console.log(stack.size); // 2

stack.clear();
console.log(stack.size); // 0
console.log(stack.isEmpty()); // true
console.log(stack.pop()); // undefined
console.log(stack.peek()); // undefined

// Run the typing and undo demonstration.
import "./undo";

function decimalToBinary(value: number): string {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new RangeError('Value must be a non-negative safe integer');
  }
  if (value === 0) return '0';
  const remainders = new Stack<number>();
  let dividend = value;
  while (dividend > 0) {
    remainders.push(dividend % 2);
    dividend = Math.floor(dividend / 2);
  }
  let result = '';
  while (!remainders.isEmpty()) {
    const remainder = remainders.pop();
    if (remainder !== undefined) result += remainder;
  }
  return result;
}

console.log(decimalToBinary(13)); // 1101
console.log(decimalToBinary(0));  // 0

function decimalToBase(value: number, base: number): string {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new RangeError('Value must be a non-negative safe integer');
  }
  if (!Number.isInteger(base) || base < 2 || base > 36) {
    throw new RangeError('Base must be an integer between 2 and 36');
  }
  if (value === 0) return '0';
  const digits = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const remainders = new Stack<number>();
  let dividend = value;
  while (dividend > 0) {
    remainders.push(dividend % base);
    dividend = Math.floor(dividend / base);
  }
  let result = '';
  while (!remainders.isEmpty()) {
    const remainder = remainders.pop();
    if (remainder !== undefined) result += digits[remainder];
  }
  return result;
}

console.log(decimalToBase(100345, 2));  // 11000011111111001
console.log(decimalToBase(100345, 8));  // 303771
console.log(decimalToBase(100345, 16)); // 187F9
console.log(decimalToBase(100345, 35)); // 2BW0
console.log(decimalToBase(100345, 36)); // 25FD

type OpeningBracket = '(' | '[' | '{';
type ClosingBracket = ')' | ']' | '}';
const matchingBracket: Record<ClosingBracket, OpeningBracket> = {
  ')': '(',
  ']': '[',
  '}': '{',
};

function isClosingBracket(character: string): character is ClosingBracket {
  return Object.hasOwn(matchingBracket, character);
}

function isValidParentheses(input: string): boolean {
  if (input.length % 2 !== 0) return false;
  const stack: OpeningBracket[] = [];
  for (const character of input) {
    if (character === '(' || character === '[' || character === '{') {
      stack.push(character);
      continue;
    }
    if (!isClosingBracket(character)) return false;
    if (stack.pop() !== matchingBracket[character]) return false;
  }
  return stack.length === 0;
}

console.log(isValidParentheses("")); // true
console.log(isValidParentheses("()[]{}")); // true
console.log(isValidParentheses("([])")); // true
console.log(isValidParentheses("(]")); // false
console.log(isValidParentheses("([)]")); // false
console.log(isValidParentheses("((")); // false
console.log(isValidParentheses(")(")); // false
console.log(isValidParentheses("(ab)")); // false
console.log(isValidParentheses("(")); // false

class MinStack {
  private values: number[] = [];
  private minimums: number[] = [];

  push(value: number): void {
    if (Number.isNaN(value)) {
      throw new RangeError('NaN does not have an ordering');
    }
    this.values.push(value);
    const currentMinimum = this.minimums.at(-1);
    if (currentMinimum === undefined || value <= currentMinimum) {
      this.minimums.push(value);
    }
  }

  pop(): number | undefined {
    const value = this.values.pop();
    if (value !== undefined && value === this.minimums.at(-1)) {
      this.minimums.pop();
    }
    return value;
  }

  top(): number | undefined {
    return this.values.at(-1);
  }

  getMin(): number | undefined {
    return this.minimums.at(-1);
  }
}

(() => {
  const minStack = new MinStack();
  minStack.push(-2);
  minStack.push(0);
  minStack.push(-3);
  console.log(minStack.getMin()); // -3
  minStack.pop();
  console.log(minStack.top());    // 0
  console.log(minStack.getMin()); // -2

  const duplicateStack = new MinStack();
  duplicateStack.push(2);
  duplicateStack.push(1);
  duplicateStack.push(1);
  console.log(duplicateStack.getMin()); // 1
  duplicateStack.pop();
  console.log('One minimum remains:', duplicateStack.getMin()); // 1
  duplicateStack.pop();
  console.log('Previous minimum restored:', duplicateStack.getMin()); // 2
})();
