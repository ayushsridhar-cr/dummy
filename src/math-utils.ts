/** Sum a list of numbers. */
export function sum(values: number[]): number {
  return values.reduce((total, value) => total + value, 0);
}

/** Arithmetic mean of a list of numbers. Returns 0 for an empty list. */
export function average(values: number[]): number {
  if (values.length === 0) return 0;
  return sum(values) / values.length;
}
