/** Sum a list of numbers. */
export function sum(values: number[]): number {
  return values.reduce((total, value) => total + value, 0);
}

/** Arithmetic mean of a list of numbers. */
export function average(values: number[]): number {
  return sum(values) / values.length;
}
