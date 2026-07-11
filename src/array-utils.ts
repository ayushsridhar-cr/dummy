/** Split an array into chunks of the given size. */
export function chunk<T>(items: T[], size: number): T[][] {
  const result: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    result.push(items.slice(i, i + size));
  }
  return result;
}

/** Return the unique values of an array, preserving first-seen order. */
export function unique<T>(items: T[]): T[] {
  return [...new Set(items)];
}
