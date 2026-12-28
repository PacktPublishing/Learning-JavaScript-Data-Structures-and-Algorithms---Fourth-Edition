import LinkedList from './linked-list';

interface Task {
  id: number;
  description: string;
}

const tasks = new LinkedList<Task>();
const requirements = tasks.append({
  id: 1,
  description: 'Collect requirements',
});
tasks.insertAfter(requirements, {
  id: 2,
  description: 'Implement feature',
});
tasks.prepend({ id: 0, description: 'Create project' });

const implementationTask = tasks.find((task) => task.id === 2);
console.log(implementationTask);
tasks.remove((task) => task.id === 1);
console.log(tasks.toArray());
