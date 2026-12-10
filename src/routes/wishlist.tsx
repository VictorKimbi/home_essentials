import { createFileRoute, Link } from "@tanstack/react-router";

import { ProductGrid } from "@/components/site/product-grid";
import { Button } from "@/components/ui/button";
import { products } from "@/data/catalog";
import { useShop } from "@/hooks/use-shop";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: pageMeta("Your Wishlist", "The home essentials you've saved for later.", { noindex: true }),
  }),
  component: WishlistPage,
});

function WishlistPage() {
  const { wishlist, ready } = useShop();
  const saved = products.filter((p) => wishlist.includes(p.slug));

  return (
    <div className="container-page py-10 md:py-16">
      <h1 className="text-5xl md:text-6xl">Your wishlist</h1>
      <p className="mt-3 text-muted-foreground">Saved on this device, ready when you are.</p>
      <div className="mt-8">
        {!ready ? (
          <p className="text-muted-foreground">Loading your wishlist…</p>
        ) : saved.length === 0 ? (
          <div className="rounded-md border border-dashed border-border py-20 text-center">
            <h2 className="text-3xl">Nothing saved yet</h2>
            <p className="mt-2 text-muted-foreground">Tap the heart on any product to save it here.</p>
            <Button asChild size="xl" className="mt-6 uppercase">
              <Link to="/shop">Browse the shop</Link>
            </Button>
          </div>
        ) : (
          <ProductGrid products={saved} />
        )}
      </div>
    </div>
  );
}
