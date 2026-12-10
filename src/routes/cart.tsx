import { createFileRoute, Link } from "@tanstack/react-router";
import { Trash2 } from "lucide-react";

import { OrderSummary } from "@/components/site/order-summary";
import { QuantitySelector } from "@/components/site/quantity-selector";
import { Button } from "@/components/ui/button";
import { useShop } from "@/hooks/use-shop";
import { lineTotal } from "@/lib/cart";
import { formatZAR } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: pageMeta("Your Cart", "Review the items in your cart before sending your order on WhatsApp.", { noindex: true }),
  }),
  component: CartPage,
});

function CartPage() {
  const { lines, ready, setQuantity, removeFromCart } = useShop();

  return (
    <div className="container-page py-10 md:py-16">
      <h1 className="text-5xl md:text-6xl">Your cart</h1>
      {!ready ? (
        <p className="mt-8 text-muted-foreground">Loading your cart…</p>
      ) : lines.length === 0 ? (
        <div className="mt-8 rounded-md border border-dashed border-border py-20 text-center">
          <h2 className="text-3xl">Your cart is empty</h2>
          <p className="mt-2 text-muted-foreground">Find something lovely for your home.</p>
          <Button asChild size="xl" className="mt-6 uppercase">
            <Link to="/shop">Start shopping</Link>
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-14">
          <ul className="divide-y divide-border border-y border-border">
            {lines.map((line) => (
              <li key={line.product.slug} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 py-5 sm:grid-cols-[7rem_minmax(0,1fr)]">
                <Link to="/product/$slug" params={{ slug: line.product.slug }} className="block overflow-hidden rounded-md bg-muted">
                  <img src={line.product.images[0]} alt="" width={224} height={280} className="aspect-[4/5] w-full object-cover" />
                </Link>
                <div className="flex min-w-0 flex-col gap-3">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
                    <div className="min-w-0">
                      <h2 className="font-display text-xl leading-snug">
                        <Link to="/product/$slug" params={{ slug: line.product.slug }} className="hover:underline underline-offset-4">
                          {line.product.name}
                        </Link>
                      </h2>
                      <p className="text-sm text-muted-foreground">{formatZAR(line.product.price)} each</p>
                    </div>
                    <p className="font-medium tabular-nums">{formatZAR(lineTotal(line))}</p>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <QuantitySelector
                      value={line.quantity}
                      onChange={(q) => setQuantity(line.product.slug, q)}
                      label={`Quantity for ${line.product.name}`}
                    />
                    <button
                      type="button"
                      onClick={() => removeFromCart(line.product.slug)}
                      aria-label={`Remove ${line.product.name} from cart`}
                      className="inline-flex h-11 items-center gap-2 rounded-md px-3 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                    >
                      <Trash2 className="size-4" /> Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <aside className="lg:sticky lg:top-36 lg:self-start">
            <OrderSummary lines={lines}>
              <Button asChild size="xl" className="mt-6 w-full uppercase">
                <Link to="/checkout">Proceed to checkout</Link>
              </Button>
              <Link to="/shop" className="mt-4 block text-center text-sm underline underline-offset-4">
                Continue shopping
              </Link>
            </OrderSummary>
          </aside>
        </div>
      )}
    </div>
  );
}
