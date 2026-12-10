import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, X } from "lucide-react";

import { ProductGrid } from "@/components/site/product-grid";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { activeCategories, filterProducts, getCategory, products, sortOptions } from "@/data/catalog";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

type ShopSearch = { q?: string; category?: string; sort?: string; sale?: boolean };

function cleanSearch(input: { q?: string | undefined; category?: string | undefined; sort?: string | undefined; sale?: boolean | undefined }): ShopSearch {
  const out: ShopSearch = {};
  if (input.q) out.q = input.q;
  if (input.category) out.category = input.category;
  if (input.sort && input.sort !== "featured") out.sort = input.sort;
  if (input.sale) out.sale = true;
  return out;
}

export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>): ShopSearch => {
    const q = search["q"];
    const category = search["category"];
    const sort = search["sort"];
    const sale = search["sale"];
    return cleanSearch({
      q: typeof q === "string" ? q.slice(0, 80) : undefined,
      category: typeof category === "string" ? category : undefined,
      sort: typeof sort === "string" ? sort : undefined,
      sale: sale === true || sale === "true",
    });
  },
  head: () => ({
    meta: pageMeta(
      "Shop Home Essentials",
      "Browse kitchen, décor, bedroom, bathroom, storage and lifestyle essentials. Prices in ZAR — order easily on WhatsApp.",
    ),
  }),
  component: ShopPage,
});

function ShopPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const category = search.category ? getCategory(search.category) : undefined;
  const sort = sortOptions.some((o) => o.value === search.sort) ? (search.sort ?? "featured") : "featured";
  const results = filterProducts(products, {
    ...(search.q ? { q: search.q } : {}),
    ...(category ? { category: category.slug } : {}),
    ...(search.sale ? { sale: true } : {}),
    sort,
  });
  const hasFilters = Boolean(search.q || category || search.sale);

  function update(patch: { q?: string | undefined; category?: string | undefined; sort?: string | undefined; sale?: boolean | undefined }) {
    void navigate({
      to: ".",
      search: (prev) => cleanSearch({ ...prev, ...patch }),
      replace: true,
      resetScroll: false,
    });
  }

  const chip =
    "inline-flex h-11 shrink-0 items-center rounded-full border px-4 text-sm transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring";
  const chipOn = "border-primary bg-primary text-primary-foreground";
  const chipOff = "border-input bg-card text-foreground hover:bg-accent";

  return (
    <div className="container-page py-10 md:py-16">
      <header className="max-w-2xl">
        <p className="eyebrow">The collection</p>
        <h1 className="mt-2 text-5xl md:text-6xl">{category ? category.name : "Shop all"}</h1>
        <p className="mt-3 text-muted-foreground">
          Everyday essentials for a beautiful, comfortable home. All prices in South African Rand.
        </p>
      </header>

      <div className="mt-8 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
        <div className="relative">
          <label htmlFor="shop-search" className="sr-only">
            Search products
          </label>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input
            id="shop-search"
            type="search"
            placeholder="Search products"
            value={search.q ?? ""}
            onChange={(e) => update({ q: e.target.value })}
            className="h-12 bg-card pl-10 text-base"
          />
        </div>
        <div>
          <label htmlFor="shop-sort" className="sr-only">
            Sort products
          </label>
          <select
            id="shop-sort"
            value={sort}
            onChange={(e) => update({ sort: e.target.value })}
            className="h-12 w-full rounded-md border border-input bg-card px-3 text-base focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring sm:w-56"
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div role="group" aria-label="Filter products" className="-mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0">
        <button type="button" aria-pressed={!category} onClick={() => update({ category: undefined })} className={cn(chip, !category ? chipOn : chipOff)}>
          All
        </button>
        {activeCategories.map((c) => (
          <button
            key={c.slug}
            type="button"
            aria-pressed={category?.slug === c.slug}
            onClick={() => update({ category: c.slug })}
            className={cn(chip, category?.slug === c.slug ? chipOn : chipOff)}
          >
            {c.name}
          </button>
        ))}
        <button
          type="button"
          aria-pressed={search.sale === true}
          onClick={() => update({ sale: !search.sale })}
          className={cn(chip, search.sale ? chipOn : chipOff)}
        >
          On sale
        </button>
      </div>

      <div className="mt-6 flex min-h-11 items-center justify-between gap-4 border-t border-border pt-4">
        <p className="text-sm text-muted-foreground" role="status">
          {results.length} {results.length === 1 ? "product" : "products"}
        </p>
        {hasFilters ? (
          <Link to="/shop" search={cleanSearch({ sort })} className="inline-flex h-11 items-center gap-1 text-sm underline underline-offset-4">
            <X className="size-4" /> Clear filters
          </Link>
        ) : null}
      </div>

      <div className="mt-6">
        {results.length > 0 ? (
          <ProductGrid products={results} />
        ) : (
          <div className="rounded-md border border-dashed border-border py-20 text-center">
            <h2 className="text-3xl">No products found</h2>
            <p className="mt-2 text-muted-foreground">Try a different search or clear the filters.</p>
            <Button asChild className="mt-6 h-11">
              <Link to="/shop">View all products</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
