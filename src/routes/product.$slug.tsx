import { useState } from "react";
import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ChevronRight, MessageCircle, ShoppingBag, Truck } from "lucide-react";
import { toast } from "sonner";

import { WhatsAppIcon } from "@/components/site/icons";
import { Price } from "@/components/site/price";
import { ProductBadges, WishlistButton } from "@/components/site/product-card";
import { ProductGrid } from "@/components/site/product-grid";
import { QuantitySelector } from "@/components/site/quantity-selector";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { getCategory, getProduct, relatedProducts } from "@/data/catalog";
import { primaryWhatsApp, site } from "@/data/site";
import { useShop } from "@/hooks/use-shop";
import { formatZAR } from "@/lib/format";
import { pageMeta } from "@/lib/seo";
import { buildProductEnquiry, whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { name: product.name, description: product.description };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? pageMeta(loaderData.name, loaderData.description.slice(0, 155))
      : pageMeta("Product not found", "This product is not available.", { noindex: true }),
  }),
  component: ProductPage,
  notFoundComponent: ProductNotFound,
  errorComponent: ProductError,
});

function ProductNotFound() {
  return (
    <div className="container-page py-24 text-center">
      <h1 className="text-5xl">Product not found</h1>
      <p className="mt-3 text-muted-foreground">This item may have been removed or renamed.</p>
      <Button asChild className="mt-8 h-11">
        <Link to="/shop">Back to the shop</Link>
      </Button>
    </div>
  );
}

function ProductError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <div className="container-page py-24 text-center">
      <h1 className="text-5xl">This product didn't load</h1>
      <Button asChild className="mt-8 h-11">
        <Link to="/shop">Back to the shop</Link>
      </Button>
    </div>
  );
}

function ProductPage() {
  const { slug } = Route.useParams();
  const product = getProduct(slug);
  if (!product) return <ProductNotFound />;
  return <ProductDetail key={product.slug} slug={product.slug} />;
}

function ProductDetail({ slug }: { slug: string }) {
  const product = getProduct(slug);
  const { addToCart } = useShop();
  const [quantity, setQuantity] = useState(1);
  const [imageIndex, setImageIndex] = useState(0);
  if (!product) return null;
  const category = getCategory(product.category);
  const activeImage = product.images[imageIndex] ?? product.images[0];
  const related = relatedProducts(product, 4);

  return (
    <div className="container-page py-8 md:py-14">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="size-3.5" aria-hidden="true" />
        <Link to="/shop" className="hover:text-foreground">
          Shop
        </Link>
        {category ? (
          <>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <Link to="/shop" search={{ category: category.slug }} className="hover:text-foreground">
              {category.name}
            </Link>
          </>
        ) : null}
      </nav>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <div className="relative overflow-hidden rounded-md bg-muted">
            <img
              src={activeImage}
              alt={`${product.name} — photo ${imageIndex + 1}`}
              fetchPriority="high"
              width={960}
              height={1200}
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute left-3 top-3">
              <ProductBadges product={product} />
            </div>
          </div>
          {product.images.length > 1 ? (
            <ul className="mt-3 grid grid-cols-4 gap-3" aria-label="Product photos">
              {product.images.map((src, i) => (
                <li key={src}>
                  <button
                    type="button"
                    onClick={() => setImageIndex(i)}
                    aria-label={`Show photo ${i + 1}`}
                    aria-current={i === imageIndex}
                    className={cn(
                      "block w-full overflow-hidden rounded-md border-2 transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
                      i === imageIndex ? "border-primary" : "border-transparent",
                    )}
                  >
                    <img src={src} alt="" width={200} height={200} className="aspect-square w-full object-cover" />
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="lg:py-4">
          {category ? <p className="eyebrow">{category.name}</p> : null}
          <h1 className="mt-2 text-4xl md:text-5xl">{product.name}</h1>
          <Price product={product} className="mt-4 text-2xl" />
          <p className="mt-1 text-xs text-muted-foreground">
            Price in South African Rand{product.sample ? " · sample price" : ""}
          </p>
          <p className="mt-6 leading-relaxed text-foreground/85">{product.description}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <QuantitySelector value={quantity} onChange={setQuantity} label="Quantity" />
            <p className="text-sm text-muted-foreground">
              Total: <span className="font-medium text-foreground">{formatZAR(product.price * quantity)}</span>
            </p>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
            <Button
              size="xl"
              className="uppercase"
              onClick={() => {
                addToCart(product.slug, quantity);
                toast.success(`${product.name} added to your cart`, {
                  action: { label: "View cart", onClick: () => window.location.assign("/cart") },
                });
              }}
            >
              <ShoppingBag /> Add to cart
            </Button>
            <WishlistButton product={product} className="size-12 rounded-md border border-input bg-card shadow-none" />
          </div>
          <Button asChild size="xl" variant="whatsapp" className="mt-3 w-full">
            <a
              href={whatsappLink(primaryWhatsApp.number, buildProductEnquiry({ product, quantity }))}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon /> Order via WhatsApp
            </a>
          </Button>

          <dl className="mt-8 divide-y divide-border border-y border-border text-sm">
            <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 py-4">
              <Truck className="size-5 text-gold" aria-hidden="true" />
              <div>
                <dt className="font-medium">Delivery</dt>
                <dd className="mt-1 text-muted-foreground">
                  {site.deliveryFee === null
                    ? "Delivery options and the delivery fee are confirmed with you on WhatsApp when you order."
                    : `Flat delivery fee of ${formatZAR(site.deliveryFee)}.`}
                </dd>
              </div>
            </div>
            <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 py-4">
              <MessageCircle className="size-5 text-gold" aria-hidden="true" />
              <div>
                <dt className="font-medium">Questions?</dt>
                <dd className="mt-1 text-muted-foreground">
                  Message us on WhatsApp at {primaryWhatsApp.display} and we'll help you choose.
                </dd>
              </div>
            </div>
          </dl>

          <section aria-labelledby="specs-heading" className="mt-8">
            <h2 id="specs-heading" className="text-2xl">
              Specifications
            </h2>
            <dl className="mt-3 divide-y divide-border text-sm">
              {product.specifications.map((spec) => (
                <div key={spec.label} className="grid grid-cols-[8rem_minmax(0,1fr)] gap-4 py-3">
                  <dt className="text-muted-foreground">{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="mt-20">
          <SectionHeading eyebrow="You may also like" title="Related products" />
          <ProductGrid products={related} />
        </section>
      ) : null}
    </div>
  );
}
