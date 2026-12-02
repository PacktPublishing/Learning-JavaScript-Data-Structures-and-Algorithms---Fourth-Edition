export function loseLoseIndex(key: string, capacity = 37): number {
  let hash = 0;
  for (let index = 0; index < key.length; index++) {
    hash += key.charCodeAt(index);
  }
  return hash % capacity;
}

export function djb2Index(key: string, capacity = 1013): number {
  let hash = 5381;
  for (let index = 0; index < key.length; index++) {
    hash = (Math.imul(hash, 33) + key.charCodeAt(index)) >>> 0;
  }
  return hash % capacity;
}
