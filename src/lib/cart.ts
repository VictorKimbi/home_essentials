import type { Product } from "@/data/catalog";

export type CartLine = { product: Product; quantity: number };

export const MAX_QUANTITY = 99;

export function clampQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) return 1;
  return Math.min(MAX_QUANTITY, Math.max(1, Math.round(quantity)));
}

export function lineTotal(line: CartLine): number {
  return line.product.price * line.quantity;
}

export function cartSubtotal(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + lineTotal(line), 0);
}

export function cartCount(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}

/** Subtotal plus the delivery fee. A `null` fee is still to be confirmed and adds nothing. */
export function orderTotal(lines: CartLine[], deliveryFee: number | null): number {
  return cartSubtotal(lines) + (deliveryFee ?? 0);
}
