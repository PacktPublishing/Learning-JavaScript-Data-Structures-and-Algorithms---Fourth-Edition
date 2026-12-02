import Deque from './deque';
import Queue from './queue';

(() => {
  function isPalindrome(text: string): boolean {
    const normalized = text.toLowerCase().replace(/[^a-z0-9]/g, '');
    const characters = new Deque<string>();

    for (const character of normalized) {
      characters.addRear(character);
    }

    while (characters.size > 1) {
      if (characters.removeFront() !== characters.removeRear()) {
        return false;
      }
    }
    return true;
  }

  console.log('racecar:', isPalindrome('racecar'));
  console.log('Never odd or even:', isPalindrome('Never odd or even'));
  console.log('Madam, I’m Adam:', isPalindrome('Madam, I’m Adam'));
  console.log('queue:', isPalindrome('queue'));
  console.log('Empty normalized text:', isPalindrome('!?'));
})();

(() => {
  function hotPotato(players: string[], passes: number): string | undefined {
    if (players.length === 0) return undefined;
    if (!Number.isInteger(passes) || passes < 0) {
      throw new RangeError('Passes must be a nonnegative integer');
    }

    const queue = new Queue<string>();
    for (const player of players) {
      queue.enqueue(player);
    }

    while (queue.size > 1) {
      const rotations = passes % queue.size;
      for (let pass = 0; pass < rotations; pass++) {
        const player = queue.dequeue();
        if (player !== undefined) queue.enqueue(player);
      }
      console.log(`${queue.dequeue()} was eliminated`);
    }

    return queue.dequeue();
  }

  const winner = hotPotato(['Ada', 'Grace', 'Linus', 'Edsger'], 3);
  console.log('Winner:', winner);
})();
