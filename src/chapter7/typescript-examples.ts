import MySet from './set';

(() => {
  const article = {
    title: 'The importance of data structures in programming',
    content: '...',
    tags: new MySet(),
  };
  article.tags.add('programming');
  article.tags.add('data structures');
  article.tags.add('algorithms');
  article.tags.add('programming');
  console.log(article.tags.size); // 3
  for (const tag of ['data structures', 'algorithms', 'programming', 'javascript']) {
    console.log(tag, article.tags.has(tag)); // true, true, true, false
  }
  console.log(article.tags.values());
  article.tags.delete('programming');
  article.tags.add('JavaScript');
  console.log(article.tags.values()); // ['data structures', 'algorithms', 'JavaScript']
})();

(() => {
  const a = new MySet(['1', '2', '3']);
  const b = new MySet(['3', '4', '5']);
  console.log('A union B:', a.union(b).values());
  console.log('A intersection B:', a.intersection(b).values());
  console.log('A minus B:', a.difference(b).values());
  console.log('B minus A:', b.difference(a).values());
  console.log('Unchanged inputs:', a.values(), b.values());
})();

function matchCandidateWithJobs(
  candidate: { skills: MySet },
  jobPostings: Array<{ title: string; skills: MySet }>,
): Array<{ title: string; matchingSkills: string[] }> {
  return jobPostings
    .map(job => ({
      title: job.title,
      matchingSkills: candidate.skills.intersection(job.skills).values(),
    }))
    .filter(job => job.matchingSkills.length > 0)
    .sort((a, b) => b.matchingSkills.length - a.matchingSkills.length);
}

(() => {
  const job1Skills = new MySet();
  job1Skills.addAll(['JavaScript', 'Angular', 'Java', 'SQL']);
  const job2Skills = new MySet();
  job2Skills.addAll(['Python', 'Machine Learning', 'SQL', 'Statistics']);
  const jobPostings = [
    { title: 'Software Engineer', skills: job1Skills },
    { title: 'Data Scientist', skills: job2Skills },
  ];
  const candidate = {
    name: 'Loiane',
    skills: new MySet(['JavaScript', 'Angular', 'TypeScript', 'AWS']),
  };
  console.log(matchCandidateWithJobs(candidate, jobPostings));
  // [{ title: 'Software Engineer', matchingSkills: ['JavaScript', 'Angular'] }]
})();

(() => {
  const allSubscribers = new MySet(['Aelin', 'Rowan', 'Xaden', 'Poppy', 'Violet']);
  const booksInterested = new MySet(['Aelin', 'Poppy', 'Violet']);
  const alreadyPurchasedBooks = new MySet(['Poppy']);
  const targetSubscribers = booksInterested
    .intersection(allSubscribers)
    .difference(alreadyPurchasedBooks);
  function sendEmail(subscriber: string, message: string): void {
    console.log(`Email preview for ${subscriber}: ${message}`);
  }
  targetSubscribers.values().forEach((subscriber) => {
    sendEmail(subscriber, 'New books you will love!');
  });
  // Aelin and Violet
})();

(() => {
  const keywordResults = new MySet(['doc-1', 'doc-2', 'doc-4']);
  const semanticResults = new MySet(['doc-2', 'doc-3', 'doc-4']);
  const candidateDocuments = keywordResults.union(semanticResults);
  const sharedDocuments = keywordResults.intersection(semanticResults);
  const semanticOnlyDocuments = semanticResults.difference(keywordResults);
  console.log('All candidates:', candidateDocuments.values());
  // ['doc-1', 'doc-2', 'doc-4', 'doc-3']
  console.log('Found by both:', sharedDocuments.values()); // ['doc-2', 'doc-4']
  console.log('Semantic only:', semanticOnlyDocuments.values()); // ['doc-3']
})();

function filterRecipes(
  recipes: Array<{ name: string; ingredients: MySet }>,
  userIngredients: MySet,
): string[] {
  return recipes
    .filter(recipe => recipe.ingredients.isSubsetOf(userIngredients))
    .map(recipe => recipe.name);
}

(() => {
  const chickenIngredients = new MySet(['chicken', 'tomato', 'onion', 'garlic', 'ginger', 'spices']);
  const spaghettiIngredients = new MySet(['spaghetti', 'eggs', 'bacon', 'parmesan', 'pepper']);
  const recipes = [
    { name: 'Chicken Tikka Masala', ingredients: chickenIngredients },
    { name: 'Spaghetti Carbonara', ingredients: spaghettiIngredients },
  ];
  const userIngredients = new MySet(['chicken', 'tomato', 'onion', 'garlic', 'ginger', 'spices', 'rice']);
  console.log(filterRecipes(recipes, userIngredients)); // ['Chicken Tikka Masala']
  console.log('Pantry is a superset:', userIngredients.isSupersetOf(chickenIngredients)); // true
  console.log('Empty subset:', new MySet().isSubsetOf(userIngredients)); // true
})();

(() => {
  const article = {
    title: 'The importance of data structures in programming',
    content: '...',
    tags: new Set(),
  };
  article.tags.add('programming').add('data structures').add('algorithms').add('programming');
  console.log('Unique tags:', [...article.tags]);
  console.log('Size:', article.tags.size); // 3
  console.log('Has algorithms:', article.tags.has('algorithms')); // true
  article.tags.delete('programming');
  article.tags.add('JavaScript');
  console.log('Values iterator:', [...article.tags.values()]);
  console.log('Keys iterator:', [...article.tags.keys()]);
  console.log('Entries:', [...article.tags.entries()]);
  article.tags.forEach((value) => console.log('forEach:', value));
  for (const value of article.tags) console.log('for...of:', value);
  const fromArray = new Set(['programming', 'data structures', 'algorithms', 'programming']);
  console.log('Constructed from an array:', [...fromArray]);
  article.tags.clear();
  console.log('Empty after clear:', article.tags.size === 0); // true
})();

function removeDuplicates(nums: number[]): number {
  const unique = new Set(nums);
  let index = 0;

  for (const value of unique) {
    nums[index] = value;
    index += 1;
  }
  return index;
}

(() => {
  const nums = [0, 0, 1, 1, 2];
  const originalReference = nums;
  const k = removeDuplicates(nums);
  console.log('Unique count:', k); // 3
  console.log('Valid prefix:', nums.slice(0, k)); // [0, 1, 2]
  console.log('Same array object:', nums === originalReference); // true
  console.log('Full array (ignore the tail):', nums);
})();

function removeDuplicatesInPlace(nums: number[]): number {
  let write = 0;
  for (let read = 0; read < nums.length; read++) {
    if (write === 0 || nums[read] !== nums[write - 1]) {
      nums[write] = nums[read];
      write++;
    }
  }
  return write;
}

(() => {
  const nums = [1, 1, 2];
  const k = removeDuplicatesInPlace(nums);
  console.log('Unique count:', k); // 2
  console.log('Valid prefix:', nums.slice(0, k)); // [1, 2]
})();
