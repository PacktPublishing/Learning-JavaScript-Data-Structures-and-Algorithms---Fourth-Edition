const numbers: number[] = [1, 2, 3];
numbers.push(4);
// numbers.push('hello'); // TypeScript error
interface Friend {
  name: string;
  age: number;
}
const friends: Friend[] = [
  { name: 'Frodo', age: 30 },
  { name: 'Violet', age: 18 }
];
friends.sort((a, b) => a.age - b.age);
const mixed: (string | number)[] = [1, 'hello'];

console.log({ numbers, friends, mixed });
