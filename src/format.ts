/** Format a number as a USD currency string (e.g. 1234.5 -> "$1234.50"). */
export function formatCurrency(amount: number): string {
  return "$" + amount.toFixed(2);
}
