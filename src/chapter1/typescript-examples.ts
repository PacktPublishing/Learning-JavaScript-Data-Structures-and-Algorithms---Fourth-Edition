// Type inference and explicit annotations
let age = 20;
let existsFlag = true;
let language: string = 'JavaScript';

const langs = ['JavaScript', 'Ruby', 'Python'];
let favoriteLanguage: string = langs[0];

console.log(age, existsFlag, language, favoriteLanguage);

// An interface describes the properties a function needs.
interface Person {
  name: string;
  age: number;
}

function printName(person: Person): void {
  console.log(person.name);
}

const john = { name: 'John', age: 21 };
const mary = { name: 'Mary', age: 21, phone: '123-45678' };
printName(john);
printName(mary);

// Named results make the comparison contract easier to read.
enum Compare {
  LESS_THAN = -1,
  EQUALS = 0,
  BIGGER_THAN = 1
}

interface Comparable<T> {
  compareTo(other: T): Compare;
}

class MyObject implements Comparable<MyObject> {
  constructor(public age: number) {}

  compareTo(other: MyObject): Compare {
    if (this.age === other.age) {
      return Compare.EQUALS;
    }
    return this.age > other.age ? Compare.BIGGER_THAN : Compare.LESS_THAN;
  }
}

function compareTwoObjects<T>(first: Comparable<T>, second: T): Compare {
  return first.compareTo(second);
}

const younger = new MyObject(10);
const older = new MyObject(20);
console.log(compareTwoObjects(younger, older)); // -1
console.log(compareTwoObjects(older, younger)); // 1
console.log(compareTwoObjects(younger, new MyObject(10))); // 0

// A type alias gives a name to a type used elsewhere.
type UserID = string;
type User = {
  id: UserID;
  name: string;
};

const user: User = { id: 'user-1', name: 'Packt' };
console.log(user);
