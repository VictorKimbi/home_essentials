import { cartSubtotal, lineTotal, orderTotal, type CartLine } from "@/lib/cart";
import { formatZAR } from "@/lib/format";

export type OrderCustomer = {
  name: string;
  phone?: string;
  address?: string;
  notes?: string;
};

/** A link that opens WhatsApp with `text` ready to send to `number` (digits with country code). */
export function whatsappLink(number: string, text: string): string {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function buildOrderMessage(input: {
  storeName: string;
  customer: OrderCustomer;
  lines: CartLine[];
  deliveryFee: number | null;
}): string {
  const { storeName, customer, lines, deliveryFee } = input;
  const rows = [`*New order — ${storeName}*`, "", `Name: ${customer.name.trim()}`];
  if (customer.phone?.trim()) rows.push(`Phone: ${customer.phone.trim()}`);
  if (customer.address?.trim()) rows.push(`Delivery address: ${customer.address.trim()}`);
  rows.push("", "*Items*");
  lines.forEach((line, index) => {
    rows.push(
      `${index + 1}. ${line.product.name} × ${line.quantity} @ ${formatZAR(line.product.price)} = ${formatZAR(lineTotal(line))}`,
    );
  });
  rows.push("", `Subtotal: ${formatZAR(cartSubtotal(lines))}`);
  rows.push(`Delivery: ${deliveryFee === null ? "To be confirmed" : formatZAR(deliveryFee)}`);
  rows.push(
    `*Total: ${formatZAR(orderTotal(lines, deliveryFee))}${deliveryFee === null ? " (excluding delivery)" : ""}*`,
  );
  if (customer.notes?.trim()) rows.push("", `Notes: ${customer.notes.trim()}`);
  return rows.join("\n");
}

export function buildProductEnquiry(line: CartLine): string {
  return [
    "Hi! I'd like to order:",
    `${line.product.name} × ${line.quantity} @ ${formatZAR(line.product.price)}`,
    `Total: ${formatZAR(lineTotal(line))}`,
  ].join("\n");
}
