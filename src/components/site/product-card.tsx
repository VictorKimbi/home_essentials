import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { getCategory, isOnSale, type Product } from "@/data/catalog";
import { primaryWhatsApp } from "@/data/site";
import { useShop } from "@/hooks/use-shop";
import { buildProductEnquiry, whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "./icons";
import { Price } from "./price";
import { QuantitySelector } from "./quantity-selector";

export function ProductBadges({ product }: { product: Product }) {
  const badge = "rounded-sm px-2 py-1 text-[0.65rem] font-medium uppercase tracking-wider";
  return (
    <div className="flex flex-wrap gap-1.5">
      {isOnSale(product) ? <span className={cn(badge, "bg-sale text-primary-foreground")}>Sale</span> : null}
      {product.isNew ? <span className={cn(badge, "bg-espresso text-espresso-foreground")}>New</span> : null}
      {product.sample ? <span className={cn(badge, "bg-card text-muted-foreground")}>Sample</span> : null}
    </div>
  );
}

export function WishlistButton({ product, className }: { product: Product; className?: string }) {
  const { isWished, toggleWish, ready } = useShop();
  const wished = ready && isWished(product.slug);
  return (
    <button
      type="button"
      aria-pressed={wished}
      aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
      onClick={() => {
        const added = toggleWish(product.slug);
        toast(added ? "Saved to your wishlist" : "Removed from your wishlist");
      }}
      className={cn(
        "inline-flex size-11 items-center justify-center rounded-full bg-card/90 text-foreground shadow-sm transition-colors hover:bg-card focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <Heart className={cn("size-5", wished && "fill-sale text-sale")} />
    </button>
  );
}

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { addToCart } = useShop();
  const [quickView, setQuickView] = useState(false);
  const category = getCategory(product.category);

  return (
    <article className="group flex flex-col">
      <div className="relative overflow-hidden rounded-md bg-muted">
        <Link to="/product/$slug" params={{ slug: product.slug }} className="block aspect-[4/5]">
          <img
            src={product.images[0]}
            alt={product.name}
            width={960}
            height={1200}
            {...(priority ? {} : { loading: "lazy" as const })}
            className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>
        <div className="pointer-events-none absolute left-3 top-3">
          <ProductBadges product={product} />
        </div>
        <WishlistButton product={product} className="absolute right-2 top-2" />
      </div>

      <div className="flex flex-1 flex-col pt-4">
        {category ? <p className="text-xs uppercase tracking-widest text-muted-foreground">{category.name}</p> : null}
        <h3 className="mt-1 text-xl leading-snug">
          <Link to="/product/$slug" params={{ slug: product.slug }} className="hover:underline underline-offset-4">
            {product.name}
          </Link>
        </h3>
        <Price product={product} className="mt-1 text-sm" />
        <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] gap-2">
          <Button
            className="h-11"
            onClick={() => {
              addToCart(product.slug, 1);
              toast.success(`${product.name} added to your cart`);
            }}
          >
            <ShoppingBag /> Add to cart
          </Button>
          <Button
            variant="outline"
            size="tap"
            aria-label={`Quick view ${product.name}`}
            onClick={() => setQuickView(true)}
          >
            <Eye />
          </Button>
        </div>
      </div>

      <Dialog open={quickView} onOpenChange={setQuickView}>
        <DialogContent className="max-h-[92vh] max-w-3xl overflow-y-auto p-0 sm:rounded-md">
          {quickView ? <QuickView product={product} onDone={() => setQuickView(false)} /> : null}
        </DialogContent>
      </Dialog>
    </article>
  );
}

function QuickView({ product, onDone }: { product: Product; onDone: () => void }) {
  const { addToCart } = useShop();
  const [quantity, setQuantity] = useState(1);
  return (
    <div className="grid gap-0 sm:grid-cols-2">
      <img
        src={product.images[0]}
        alt={product.name}
        width={960}
        height={1200}
        className="aspect-[4/3] w-full object-cover sm:aspect-auto sm:h-full"
      />
      <div className="flex flex-col gap-4 p-6">
        <ProductBadges product={product} />
        <DialogTitle className="font-display text-3xl font-medium">{product.name}</DialogTitle>
        <Price product={product} className="text-lg" />
        <DialogDescription className="text-sm leading-relaxed">{product.description}</DialogDescription>
        <QuantitySelector value={quantity} onChange={setQuantity} label={`Quantity for ${product.name}`} className="self-start" />
        <Button
          size="xl"
          onClick={() => {
            addToCart(product.slug, quantity);
            toast.success(`${product.name} added to your cart`);
            onDone();
          }}
        >
          <ShoppingBag /> Add to cart
        </Button>
        <Button asChild variant="whatsapp" size="xl">
          <a
            href={whatsappLink(primaryWhatsApp.number, buildProductEnquiry({ product, quantity }))}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon /> Order via WhatsApp
          </a>
        </Button>
        <Link
          to="/product/$slug"
          params={{ slug: product.slug }}
          onClick={onDone}
          className="text-center text-sm underline underline-offset-4"
        >
          View full details
        </Link>
      </div>
    </div>
  );
}
