import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CreditCard } from "lucide-react";

import { WhatsAppIcon } from "@/components/site/icons";
import { OrderSummary } from "@/components/site/order-summary";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { primaryWhatsApp, site } from "@/data/site";
import { useShop } from "@/hooks/use-shop";
import { pageMeta } from "@/lib/seo";
import { buildOrderMessage, whatsappLink, type OrderCustomer } from "@/lib/whatsapp";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: pageMeta("Checkout", "Enter your details and send your order to us on WhatsApp.", { noindex: true }),
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const { lines, ready, clearCart } = useShop();
  const [form, setForm] = useState({ name: "", phone: "", address: "", notes: "" });
  const [sentLink, setSentLink] = useState<string | null>(null);

  const set = (key: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!form.name.trim() || lines.length === 0) return;
    const customer: OrderCustomer = { name: form.name };
    if (form.phone.trim()) customer.phone = form.phone;
    if (form.address.trim()) customer.address = form.address;
    if (form.notes.trim()) customer.notes = form.notes;
    const link = whatsappLink(
      primaryWhatsApp.number,
      buildOrderMessage({ storeName: site.name, customer, lines, deliveryFee: site.deliveryFee }),
    );
    window.open(link, "_blank", "noopener,noreferrer");
    setSentLink(link);
  }

  if (!ready) {
    return (
      <div className="container-page py-16">
        <p className="text-muted-foreground">Loading checkout…</p>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="container-page py-24 text-center">
        <h1 className="text-5xl">{sentLink ? "Thank you for your order" : "Nothing to check out yet"}</h1>
        <p className="mt-3 text-muted-foreground">
          {sentLink ? "We'll confirm everything with you on WhatsApp." : "Your cart is empty."}
        </p>
        <Button asChild size="xl" className="mt-8 uppercase">
          <Link to="/shop">{sentLink ? "Continue shopping" : "Start shopping"}</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container-page py-10 md:py-16">
      <h1 className="text-5xl md:text-6xl">Checkout</h1>
      <p className="mt-3 max-w-xl text-muted-foreground">
        Fill in your details and we'll prepare your order as a WhatsApp message. Send it to us and we'll
        confirm delivery and payment with you there.
      </p>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-14">
        <div>
          {sentLink ? (
            <div role="status" className="mb-8 rounded-md border border-border bg-card p-6">
              <h2 className="text-3xl">Your order is ready in WhatsApp</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Tap send in WhatsApp to place your order. If WhatsApp didn't open, use the button below.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Button asChild variant="whatsapp" size="xl">
                  <a href={sentLink} target="_blank" rel="noreferrer">
                    <WhatsAppIcon /> Open WhatsApp again
                  </a>
                </Button>
                <Button variant="outline" size="xl" onClick={clearCart}>
                  I've sent it — clear my cart
                </Button>
              </div>
            </div>
          ) : null}

          <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
            <h2 className="text-3xl sm:col-span-2">Your details</h2>
            <div className="space-y-2">
              <Label htmlFor="checkout-name">Full name</Label>
              <Input id="checkout-name" required maxLength={120} autoComplete="name" value={form.name} onChange={set("name")} className="h-12 bg-card text-base" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="checkout-phone">Phone number (optional)</Label>
              <Input id="checkout-phone" type="tel" maxLength={40} autoComplete="tel" value={form.phone} onChange={set("phone")} className="h-12 bg-card text-base" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="checkout-address">Delivery address (optional)</Label>
              <Textarea id="checkout-address" rows={3} maxLength={500} autoComplete="street-address" value={form.address} onChange={set("address")} className="bg-card text-base" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="checkout-notes">Order notes (optional)</Label>
              <Textarea id="checkout-notes" rows={3} maxLength={500} value={form.notes} onChange={set("notes")} className="bg-card text-base" />
            </div>

            <fieldset className="space-y-3 sm:col-span-2">
              <legend className="text-3xl font-display">How you'll order</legend>
              <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-md border-2 border-primary bg-card p-4">
                <WhatsAppIcon className="size-6 text-whatsapp" />
                <div>
                  <p className="font-medium">Order via WhatsApp</p>
                  <p className="text-sm text-muted-foreground">
                    Your order is sent to {primaryWhatsApp.display}. Payment and delivery are confirmed in the chat.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-md border border-dashed border-border p-4 text-muted-foreground">
                <CreditCard className="size-6" aria-hidden="true" />
                <div>
                  <p className="font-medium">Secure online payment</p>
                  <p className="text-sm">Coming soon.</p>
                </div>
              </div>
            </fieldset>

            <Button type="submit" variant="whatsapp" size="xl" className="h-14 text-base sm:col-span-2">
              <WhatsAppIcon className="size-5!" /> Send order on WhatsApp
            </Button>
            <p className="text-xs text-muted-foreground sm:col-span-2">
              Your details are only used to prepare this WhatsApp message and are not stored on the website.
            </p>
          </form>
        </div>

        <aside className="lg:sticky lg:top-36 lg:self-start">
          <OrderSummary lines={lines} showItems>
            <Link to="/cart" className="mt-5 block text-center text-sm underline underline-offset-4">
              Edit cart
            </Link>
          </OrderSummary>
        </aside>
      </div>
    </div>
  );
}
