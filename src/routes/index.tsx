import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircleHeart, ShieldCheck, Sparkles, Wallet } from "lucide-react";

import heroImg from "@/assets/hero.webp";
import promoImg from "@/assets/promo.webp";
import { InstagramIcon, WhatsAppIcon } from "@/components/site/icons";
import { NewsletterForm } from "@/components/site/newsletter-form";
import { ProductGrid } from "@/components/site/product-grid";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { activeCategories, instagramGallery, products } from "@/data/catalog";
import { primaryWhatsApp, site, testimonials } from "@/data/site";
import { pageMeta } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta(site.name, site.description),
  }),
  component: Index,
});

const promises = [
  { icon: Sparkles, title: "Quality essentials", text: "Pieces chosen to be used and loved every day." },
  { icon: Wallet, title: "Affordable prices", text: "Beautiful homeware that stays within reach." },
  { icon: MessageCircleHeart, title: "Easy WhatsApp ordering", text: "Shop online, confirm with a real person." },
  { icon: ShieldCheck, title: "Service you can trust", text: "We're a message away, before and after you buy." },
];

function Index() {
  const featured = products.filter((p) => p.featured).slice(0, 4);
  const bestSellers = products.filter((p) => p.bestSeller).slice(0, 4);
  const newArrivals = [...products]
    .filter((p) => p.isNew)
    .sort((a, b) => b.addedAt.localeCompare(a.addedAt))
    .slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-secondary">
        <div className="container-page relative z-10 py-14 pb-24 md:py-24 lg:py-36">
          <div className="fade-up max-w-xl">
            <p className="eyebrow">Home & lifestyle essentials</p>
            <h1 className="mt-4 text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
              Make Your House Feel Like Home.
            </h1>
            <p className="mt-5 max-w-md text-lg text-foreground/80">
              Quality, affordable essentials for modern living — thoughtfully chosen to bring warmth,
              comfort and style to every room.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="xl" className="uppercase">
                <Link to="/shop">
                  Shop Now <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="xl" variant="outline" className="bg-transparent">
                <a
                  href={whatsappLink(primaryWhatsApp.number, `Hi ${site.name}! I'd like to place an order.`)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <WhatsAppIcon /> Order on WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
        <img
          src={heroImg}
          alt="A calm living room corner styled with a linen sofa, ceramic vase and woven basket"
          fetchPriority="high"
          width={1800}
          height={1200}
          className="absolute inset-0 -z-0 size-full object-cover object-right"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-r from-secondary via-secondary/85 to-secondary/30 lg:via-secondary/70 lg:to-transparent"
        />
      </section>

      {/* Promises */}
      <section aria-label="Why shop with us" className="border-b border-border bg-card">
        <ul className="container-page grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:grid-cols-4">
          {promises.map((p) => (
            <li key={p.title} className="flex flex-col gap-2 sm:flex-row sm:gap-4">
              <p.icon className="size-6 shrink-0 text-gold" aria-hidden="true" />
              <div>
                <p className="font-medium">{p.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {site.sampleCatalogue ? (
        <p className="bg-muted px-5 py-3 text-center text-xs text-muted-foreground">
          Sample catalogue: the products, prices and reviews shown are placeholders until the real range is added.
        </p>
      ) : null}

      {/* Featured */}
      <section className="container-page py-16 md:py-24">
        <SectionHeading
          eyebrow="Handpicked for you"
          title="Featured products"
          action={
            <Link to="/shop" className="inline-flex items-center gap-2 text-sm underline underline-offset-4">
              View all <ArrowRight className="size-4" />
            </Link>
          }
        />
        <ProductGrid products={featured} />
      </section>

      {/* Categories */}
      <section className="bg-secondary/60 py-16 md:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Every room, covered" title="Shop by category" />
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {activeCategories.map((c) => (
              <li key={c.slug}>
                <Link
                  to="/shop"
                  search={{ category: c.slug }}
                  className="group relative block overflow-hidden rounded-md"
                >
                  <img
                    src={c.image}
                    alt=""
                    loading="lazy"
                    width={960}
                    height={1200}
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-espresso/85 to-transparent p-4 pt-16 text-espresso-foreground">
                    <span className="block font-display text-xl leading-tight md:text-2xl">{c.name}</span>
                    <span className="mt-1 block text-xs uppercase tracking-widest opacity-80">{c.blurb}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Best sellers */}
      <section className="container-page py-16 md:py-24">
        <SectionHeading
          eyebrow="Customer favourites"
          title="Best sellers"
          action={
            <Link
              to="/shop"
              search={{ sort: "popular" }}
              className="inline-flex items-center gap-2 text-sm underline underline-offset-4"
            >
              Shop most popular <ArrowRight className="size-4" />
            </Link>
          }
        />
        <ProductGrid products={bestSellers} />
      </section>

      {/* Promo banners */}
      <section className="container-page grid gap-4 lg:grid-cols-[3fr_2fr]">
        <div className="relative isolate overflow-hidden rounded-md bg-espresso text-espresso-foreground">
          <img
            src={promoImg}
            alt=""
            loading="lazy"
            width={1600}
            height={900}
            className="absolute inset-0 -z-10 size-full object-cover opacity-55"
          />
          <div className="max-w-md p-8 py-14 md:p-12 md:py-20">
            <p className="text-xs uppercase tracking-[0.22em] opacity-85">Special offers</p>
            <h2 className="mt-3 text-4xl md:text-5xl">Lovely pieces, lower prices.</h2>
            <p className="mt-3 opacity-90">Browse everything currently marked down in the shop.</p>
            <Button asChild size="xl" variant="secondary" className="mt-7 uppercase">
              <Link to="/shop" search={{ sale: true }}>
                Shop the sale
              </Link>
            </Button>
          </div>
        </div>
        <div className="flex flex-col justify-center rounded-md border border-border bg-card p-8 md:p-12">
          <p className="eyebrow">Prefer to chat?</p>
          <h2 className="mt-3 text-4xl">Order directly on WhatsApp.</h2>
          <p className="mt-3 text-muted-foreground">
            Send us what you're looking for and we'll help you put your order together.
          </p>
          <Button asChild size="xl" variant="whatsapp" className="mt-7 self-start">
            <a
              href={whatsappLink(primaryWhatsApp.number, `Hi ${site.name}! I'd like to place an order.`)}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon /> Chat to us
            </a>
          </Button>
        </div>
      </section>

      {/* New arrivals */}
      <section className="container-page py-16 md:py-24">
        <SectionHeading
          eyebrow="Just landed"
          title="New arrivals"
          action={
            <Link
              to="/shop"
              search={{ sort: "newest" }}
              className="inline-flex items-center gap-2 text-sm underline underline-offset-4"
            >
              Shop newest <ArrowRight className="size-4" />
            </Link>
          }
        />
        <ProductGrid products={newArrivals} />
      </section>

      {/* Testimonials */}
      <section className="bg-secondary/60 py-16 md:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Kind words" title="What our customers say" />
          <ul className="grid gap-5 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <li key={i} className="flex flex-col rounded-md border border-border bg-card p-7">
                {t.placeholder ? (
                  <span className="mb-4 self-start rounded-sm bg-muted px-2 py-1 text-[0.65rem] uppercase tracking-wider text-muted-foreground">
                    Placeholder
                  </span>
                ) : null}
                <blockquote className="flex-1 font-display text-2xl leading-snug">“{t.quote}”</blockquote>
                <p className="mt-6 text-sm font-medium">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Instagram */}
      <section className="container-page py-16 md:py-24">
        <SectionHeading
          eyebrow={site.instagramHandle}
          title="Follow us on Instagram"
          action={
            <Button asChild size="xl" variant="outline">
              <a href={site.instagramUrl} target="_blank" rel="noreferrer">
                <InstagramIcon /> Follow {site.instagramHandle}
              </a>
            </Button>
          }
        >
          See new arrivals, styling ideas and what's in store first.
        </SectionHeading>
        <ul className="grid grid-cols-3 gap-2 md:grid-cols-6 md:gap-3">
          {instagramGallery.map((src, i) => (
            <li key={src}>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open Instagram (photo ${i + 1})`}
                className="group relative block overflow-hidden rounded-md"
              >
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  width={800}
                  height={800}
                  className="aspect-square w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Newsletter */}
      <section className="border-t border-border bg-card py-16 md:py-20">
        <div className="container-page grid items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Newsletter</p>
            <h2 className="mt-2 text-4xl md:text-5xl">Be the first to know.</h2>
            <p className="mt-3 max-w-md text-muted-foreground">
              New arrivals, restocks and special offers, straight to your inbox.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
