import { describe, expect, it } from "vitest";

import type { Product } from "@/data/catalog";
import { cartSubtotal, clampQuantity, orderTotal, type CartLine } from "@/lib/cart";
import { formatZAR } from "@/lib/format";
import { buildOrderMessage, whatsappLink } from "@/lib/whatsapp";

function product(name: string, price: number): Product {
  return {
    slug: name.toLowerCase().replace(/\s+/g, "-"),
    name,
    category: "kitchen",
    price,
    description: "",
    specifications: [],
    images: [],
    featured: false,
    bestSeller: false,
    isNew: false,
    popularity: 0,
    addedAt: "2026-01-01",
    sample: true,
  };
}

const lines: CartLine[] = [
  { product: product("Bowl", 250), quantity: 2 },
  { product: product("Vase", 1200), quantity: 1 },
];

describe("cart totals", () => {
  it("adds up price × quantity for every line", () => {
    expect(cartSubtotal(lines)).toBe(1700);
  });

  it("adds the delivery fee to the total, and nothing while it is unconfirmed", () => {
    expect(orderTotal(lines, 100)).toBe(1800);
    expect(orderTotal(lines, null)).toBe(1700);
  });

  it("keeps quantities between 1 and 99", () => {
    expect(clampQuantity(0)).toBe(1);
    expect(clampQuantity(150)).toBe(99);
  });

  it("shows prices in rand", () => {
    expect(formatZAR(1700)).toBe("R1,700.00");
  });
});

describe("WhatsApp order message", () => {
  const message = buildOrderMessage({
    storeName: "Nombu Home Essentials",
    customer: { name: "Thandi M" },
    lines,
    deliveryFee: null,
  });

  it("contains the customer name, each product, quantity, price and the total", () => {
    expect(message).toContain("Name: Thandi M");
    expect(message).toContain("Bowl × 2 @ R250.00 = R500.00");
    expect(message).toContain("Vase × 1 @ R1,200.00 = R1,200.00");
    expect(message).toContain("Total: R1,700.00");
  });

  it("is sent to the configured number", () => {
    const link = whatsappLink("+27 79 404 9582", message);
    expect(link.startsWith("https://wa.me/27794049582?text=")).toBe(true);
    expect(decodeURIComponent(link.split("text=")[1] ?? "")).toBe(message);
  });
});
