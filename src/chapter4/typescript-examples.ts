import Stack from "./stack";

interface EditorAction {
  type: 'typing';
  text: string;
}

(() => {
  const undoStack = new Stack<EditorAction>();
  console.log(undoStack.isEmpty()); // true
  let editorText = '';

  for (const character of 'Stack') {
    editorText += character;
    undoStack.push({ type: 'typing', text: character });
  }
  console.log(undoStack.peek()); // { type: 'typing', text: 'k' }
  console.log(undoStack.size); // 5

  const lastAction = undoStack.pop();
  if (lastAction !== undefined) {
    editorText = editorText.slice(0, editorText.length - lastAction.text.length);
    console.log('Undo:', lastAction);
  }
  console.log(editorText); // 'Stac'
  console.log(undoStack.size); // 4
})();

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

console.log(isValidParentheses('()'));   // true
console.log(isValidParentheses('([])')); // true
console.log(isValidParentheses('(]'));   // false
console.log(isValidParentheses('([)]')); // false
console.log(isValidParentheses('(('));   // false
console.log(isValidParentheses(''));     // true
console.log(isValidParentheses('ab'));   // false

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

  const duplicates = new MinStack();
  duplicates.push(2);
  duplicates.push(1);
  duplicates.push(1);
  duplicates.pop();
  console.log('One minimum remains:', duplicates.getMin()); // 1
  duplicates.pop();
  console.log('Previous minimum restored:', duplicates.getMin()); // 2
})();
