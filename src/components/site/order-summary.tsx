import type { ReactNode } from "react";

import { site } from "@/data/site";
import { cartSubtotal, orderTotal, type CartLine } from "@/lib/cart";
import { formatZAR } from "@/lib/format";

export function OrderSummary({ lines, showItems = false, children }: { lines: CartLine[]; showItems?: boolean; children?: ReactNode }) {
  const fee = site.deliveryFee;
  return (
    <section aria-labelledby="summary-heading" className="rounded-md border border-border bg-card p-6">
      <h2 id="summary-heading" className="text-3xl">
        Order summary
      </h2>
      {showItems ? (
        <ul className="mt-4 divide-y divide-border border-y border-border text-sm">
          {lines.map((line) => (
            <li key={line.product.slug} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 py-3">
              <span className="min-w-0">
                {line.product.name} <span className="text-muted-foreground">× {line.quantity}</span>
              </span>
              <span className="tabular-nums">{formatZAR(line.product.price * line.quantity)}</span>
            </li>
          ))}
        </ul>
      ) : null}
      <dl className="mt-4 space-y-3 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Subtotal</dt>
          <dd className="tabular-nums" data-testid="summary-subtotal">
            {formatZAR(cartSubtotal(lines))}
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Delivery fee</dt>
          <dd className="tabular-nums">{fee === null ? "Confirmed on WhatsApp" : formatZAR(fee)}</dd>
        </div>
        <div className="flex justify-between gap-4 border-t border-border pt-4 text-base font-medium">
          <dt>Total{fee === null ? " (excl. delivery)" : ""}</dt>
          <dd className="tabular-nums" data-testid="summary-total">
            {formatZAR(orderTotal(lines, fee))}
          </dd>
        </div>
      </dl>
      {children}
    </section>
  );
}
