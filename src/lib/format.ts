/** Formats a rand amount as South African currency, e.g. 1250 -> "R1,250.00". */
export function formatZAR(amount: number): string {
  return `R${amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}
