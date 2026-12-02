// TypeScript infers number[] from the initializer.
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const scores: number[] = [80, 92];
const mixed: (string | number)[] = ['Poppy', 150, 'Violet', 120];
const leaderboardEntry: [string, number] = ['Poppy', 150];

console.log('Inferred numbers:', numbers);
console.log('Scores:', scores);
console.log('Mixed values:', mixed);
console.log('Player and score:', leaderboardEntry);

interface Friend {
  name: string;
  age: number;
}

const friends = [
  { name: 'Frodo', age: 30 },
  { name: 'Violet', age: 18 },
  { name: 'Aelin', age: 20 }
];

const compareFriends = (friendA: Friend, friendB: Friend): number =>
  friendA.age - friendB.age;

friends.sort(compareFriends);
console.log('Friends sorted by age:', friends);

const raffleParticipants: string[] = [
  'alice@example.com',
  'bob@example.com',
  'charlie@example.com'
];

const sendConfirmationEmail = (email: string, raffleNumber: number): void => {
  console.log(`Hi ${email}, your raffle number is ${raffleNumber}`);
};

const sendSpecialPrizeEmail = (email: string): void => {
  console.log(`Congrats ${email}! You've won a special prize!`);
};

raffleParticipants.forEach((value, index, array) => {
  const raffleNumber = index + 1;
  sendConfirmationEmail(value, raffleNumber);

  if (index === array.length - 1) {
    sendSpecialPrizeEmail(value);
  }
});

function reverseArray2(a: number[]): number[] {
  const result = [];
  for (let i = a.length - 1; i >= 0; i--) {
    result.push(a[i]);
  }
  return result;
}

console.log('Manual reversal:', reverseArray2([1, 4, 3, 2]));
