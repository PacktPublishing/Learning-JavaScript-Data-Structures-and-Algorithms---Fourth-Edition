import Queue from './queue';

interface PrintJob {
  document: string;
  pages: number;
}

const printQueue = new Queue<PrintJob>();

printQueue.enqueue({ document: 'Chapter05.docx', pages: 20 });
printQueue.enqueue({ document: 'Queues.pdf', pages: 12 });
printQueue.enqueue({ document: 'TypeScript.pdf', pages: 30 });

console.log('First job:', printQueue.front());
while (!printQueue.isEmpty()) {
  const job = printQueue.dequeue();
  if (job !== undefined) {
    console.log(`Printing ${job.document} (${job.pages} pages)`);
  }
}
console.log(printQueue.toString());
