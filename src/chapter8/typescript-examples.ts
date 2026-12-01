import { createHash } from 'node:crypto';
import Dictionary from './dictionary';
import { djb2Index, loseLoseIndex } from './hash-functions';
import HashTable from './hash-table';
import HashTableSeparateChaining from './hash-table-separate-chaining';
import HashTableLinearProbing from './hash-table-linear-probing';

// AI request cache
{
  type Request = { model: string; prompt: string };

  function requestKey(request: Request): string {
    const input = JSON.stringify([request.model, request.prompt]);
    return createHash('sha256').update(input, 'utf8').digest('hex');
  }

  const hashedCache = new Map<string, string>();

  function cacheResponse(request: Request, response: string): void {
    hashedCache.set(requestKey(request), response);
  }

  function getCachedResponse(request: Request): string | undefined {
    return hashedCache.get(requestKey(request));
  }

  const request = { model: 'example-model', prompt: 'Explain how a binary tree works.' };
  cacheResponse(request, 'A binary tree has nodes with at most two children.');
  console.log('Exact request:', getCachedResponse({ ...request }));
  console.log('Different model:', getCachedResponse({ ...request, model: 'other-model' }));

  const rephrased = { ...request, prompt: 'What is a binary tree?' };
  console.log('Same digest after rephrasing:', requestKey(request) === requestKey(rephrased));
  console.log('Rephrased request:', getCachedResponse(rephrased));
}

// Vocabulary
{
  const vocabulary = new Map<string, number>([
    ['hello', 101], ['world', 102], ['computer', 103], ['learning', 104],
  ]);
  const sentence = ['hello', 'world', 'again'];
  const unknownTokenId = 0;
  console.log('Token IDs:', sentence.map(word => vocabulary.get(word) ?? unknownTokenId));
}

// Dictionary translations
{
  const translations = new Dictionary<string>();
  translations.set('hello', 'olá');
  translations.set('thank you', 'obrigado');
  translations.set('book', 'livro');
  translations.set('cat', 'gato');
  translations.set('computer', 'computador');

  function translateWord(word: string): void {
    const translation = translations.get(word);
    console.log(translation === undefined
      ? `Sorry, no translation found for "${word}"`
      : `The translation of "${word}" is "${translation}"`);
  }

  translateWord('hello');
  translateWord('dog');
  translations.forEach((value, key) => console.log(`${key}: ${value}`));
  console.log('All translations:', translations.values());
  console.log('All words:', translations.keys());

  const metadata = new Dictionary<string | null | undefined>();
  metadata.set('__proto__', undefined);
  metadata.set('description', null);
  console.log('Present with undefined:', metadata.hasKey('__proto__'), metadata.get('__proto__'));
  console.log('Present with null:', metadata.hasKey('description'), metadata.get('description'));
}

// Native Map
{
  const nativeTranslations = new Map<string, string>([['hello', 'olá'], ['book', 'livro']]);
  console.log('Has book:', nativeTranslations.has('book'));
  console.log('Book:', nativeTranslations.get('book'));
  console.log('Size:', nativeTranslations.size);
  nativeTranslations.set('cat', 'gato');
  console.log('Native keys:', [...nativeTranslations.keys()]);
  for (const [word, translation] of nativeTranslations) {
    console.log(`${word}: ${translation}`);
  }
}

// Weak collections
{
  type Person = { name: string };

  const notes = new WeakMap<Person, { label: string }>();
  const person = { name: 'Aelin' };
  notes.set(person, { label: 'Workshop participant' });
  console.log('Metadata:', notes.get(person)?.label);

  const seenPeople = new WeakSet<Person>();
  seenPeople.add(person);
  console.log('Same object:', seenPeople.has(person));
  console.log('Different object, same name:', seenPeople.has({ name: 'Aelin' }));
}

// Address book input
const collisionNames = [
  'Ygritte', 'Jonathan', 'Jamie', 'Jack', 'Jasmine', 'Jake',
  'Nathan', 'Athelstan', 'Sue', 'Aethelwulf', 'Sargeras',
];
const emailFor = (name: string): string => `${name.toLowerCase()}@example.com`;

// Single-slot address book
{
  const book = new HashTable<string>();
  book.put('Jonathan', emailFor('Jonathan'));
  book.put('Jamie', emailFor('Jamie'));
  console.log('Home indices:', book.hash('Jonathan'), book.hash('Jamie'));
  console.log('Jonathan lookup after collision:', book.get('Jonathan'));

  const fullBook = new HashTable<string>();
  for (const name of collisionNames) {
    fullBook.put(name, emailFor(name));
  }
  console.log(fullBook.toString());
}

// Separate chaining
{
  const book = new HashTableSeparateChaining<string>();
  for (const name of collisionNames) {
    book.put(name, emailFor(name));
  }
  console.table(book.occupiedBuckets().map(({ index, keys }) => ({
    index, keys: keys.join(', '),
  })));
  console.log('Jonathan:', book.get('Jonathan'));
  console.log('Remove Jonathan:', book.remove('Jonathan'));
  console.log('Jamie is still available:', book.get('Jamie'));
}

// Linear probing
{
  const wrap = new HashTableLinearProbing<string>(4);
  wrap.put('c', 'first');
  wrap.put('g', 'second');
  console.log('g before deletion:', wrap.slotOf('g'), wrap.get('g'));
  wrap.remove('c');
  console.log('g after deletion:', wrap.slotOf('g'), wrap.get('g'));

  const book = new HashTableLinearProbing<string>();
  for (const name of collisionNames) {
    book.put(name, emailFor(name));
  }
  const beforeDeletion = collisionNames.map(name => book.slotOf(name));
  book.remove('Jonathan');
  console.table(collisionNames.map((name, index) => ({
    name,
    home: loseLoseIndex(name),
    before: beforeDeletion[index],
    after: book.slotOf(name) ?? 'removed',
  })));
  console.log('Jamie:', book.get('Jamie'));
  console.log('Sargeras:', book.get('Sargeras'));
}

// Comparing hash functions
{
  console.table(['Jonathan', 'Jamie', 'Sue', 'Aethelwulf'].map(name => ({
    name, sum: loseLoseIndex(name), djb2: djb2Index(name),
  })));
}

// Integer to Roman
{
  const romanValues = new Map<string, number>([
    ['M', 1000], ['CM', 900], ['D', 500], ['CD', 400],
    ['C', 100], ['XC', 90], ['L', 50], ['XL', 40],
    ['X', 10], ['IX', 9], ['V', 5], ['IV', 4], ['I', 1],
  ]);

  function intToRoman(num: number): string {
    if (!Number.isInteger(num) || num < 1 || num > 3999) {
      throw new RangeError('Expected an integer from 1 to 3999');
    }

    let result = '';
    for (const [symbol, value] of romanValues) {
      while (num >= value) {
        result += symbol;
        num -= value;
      }
    }
    return result;
  }

  console.log('58:', intToRoman(58));
  console.log('1994:', intToRoman(1994));
}
