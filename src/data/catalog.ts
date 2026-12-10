/**
 * The product catalogue. To add, edit or remove a product, change the `products`
 * list below — every page (shop, product pages, best sellers, search) reads from it.
 */
import kitchenImg from "@/assets/kitchen.webp";
import decorImg from "@/assets/decor.webp";
import bathroomImg from "@/assets/bathroom.webp";
import bedroomImg from "@/assets/bedroom.webp";
import storageImg from "@/assets/storage.webp";
import cleaningImg from "@/assets/cleaning.webp";
import lifestyleImg from "@/assets/lifestyle.webp";
import detail1 from "@/assets/detail-1.webp";
import detail2 from "@/assets/detail-2.webp";
import detail3 from "@/assets/detail-3.webp";
import detail4 from "@/assets/detail-4.webp";
import detail5 from "@/assets/detail-5.webp";
import detail6 from "@/assets/detail-6.webp";

export type Category = {
  slug: string;
  name: string;
  blurb: string;
  image: string;
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  /** Price in rand. */
  price: number;
  /** Original price in rand when the product is on sale. */
  compareAtPrice?: number;
  description: string;
  specifications: { label: string; value: string }[];
  images: string[];
  featured: boolean;
  bestSeller: boolean;
  isNew: boolean;
  /** Higher = more popular (used for "Most popular" sorting). */
  popularity: number;
  /** ISO date the product was added (used for "Newest" sorting). */
  addedAt: string;
  /** True while this is a stand-in for a real product. */
  sample: boolean;
};

export const categories: Category[] = [
  { slug: "kitchen", name: "Kitchen Essentials", blurb: "Cook, serve and store", image: kitchenImg },
  { slug: "decor", name: "Home Décor", blurb: "Finishing touches", image: decorImg },
  { slug: "bathroom", name: "Bathroom Essentials", blurb: "Everyday calm", image: bathroomImg },
  { slug: "bedroom", name: "Bedroom Essentials", blurb: "Soft layers", image: bedroomImg },
  { slug: "storage", name: "Storage & Organisation", blurb: "A place for everything", image: storageImg },
  { slug: "cleaning", name: "Cleaning Essentials", blurb: "Tidy, beautifully", image: cleaningImg },
  { slug: "lifestyle", name: "Lifestyle Accessories", blurb: "Little luxuries", image: lifestyleImg },
];

type SampleInput = {
  n: number;
  category: string;
  label: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  featured?: boolean;
  bestSeller?: boolean;
  isNew?: boolean;
  popularity: number;
  addedAt: string;
};

function sampleProduct(input: SampleInput): Product {
  const num = String(input.n).padStart(2, "0");
  return {
    slug: `sample-${input.category}-item-${num}`,
    name: `Sample ${input.label} Item ${num}`,
    category: input.category,
    price: input.price,
    ...(input.compareAtPrice !== undefined ? { compareAtPrice: input.compareAtPrice } : {}),
    description:
      "Placeholder description. Replace this with the real product details — what it is, what it's made of and why customers love it.",
    specifications: [
      { label: "Material", value: "To be added" },
      { label: "Dimensions", value: "To be added" },
      { label: "Colour", value: "To be added" },
      { label: "Care", value: "To be added" },
    ],
    images: input.images,
    featured: input.featured ?? false,
    bestSeller: input.bestSeller ?? false,
    isNew: input.isNew ?? false,
    popularity: input.popularity,
    addedAt: input.addedAt,
    sample: true,
  };
}

// Sample products with sample prices. Replace with the real range.
export const products: Product[] = [
  sampleProduct({ n: 1, category: "kitchen", label: "Kitchen", price: 250, images: [kitchenImg, detail1, detail4], featured: true, bestSeller: true, popularity: 95, addedAt: "2026-09-01" }),
  sampleProduct({ n: 2, category: "kitchen", label: "Kitchen", price: 180, compareAtPrice: 220, images: [detail4, kitchenImg, detail1], bestSeller: true, popularity: 88, addedAt: "2026-10-12" }),
  sampleProduct({ n: 3, category: "kitchen", label: "Kitchen", price: 320, images: [detail1, kitchenImg], isNew: true, popularity: 60, addedAt: "2026-12-01" }),
  sampleProduct({ n: 1, category: "decor", label: "Décor", price: 400, images: [decorImg, detail2, detail6], featured: true, popularity: 90, addedAt: "2026-08-20" }),
  sampleProduct({ n: 2, category: "decor", label: "Décor", price: 150, images: [detail2, decorImg], isNew: true, bestSeller: true, popularity: 82, addedAt: "2026-11-28" }),
  sampleProduct({ n: 1, category: "bathroom", label: "Bathroom", price: 200, images: [bathroomImg, detail3], featured: true, popularity: 75, addedAt: "2026-09-15" }),
  sampleProduct({ n: 2, category: "bathroom", label: "Bathroom", price: 280, compareAtPrice: 350, images: [detail3, bathroomImg], popularity: 70, addedAt: "2026-10-30" }),
  sampleProduct({ n: 1, category: "bedroom", label: "Bedroom", price: 650, images: [bedroomImg, detail6, detail5], featured: true, bestSeller: true, popularity: 93, addedAt: "2026-07-10" }),
  sampleProduct({ n: 2, category: "bedroom", label: "Bedroom", price: 300, images: [detail6, bedroomImg], isNew: true, popularity: 65, addedAt: "2026-12-05" }),
  sampleProduct({ n: 1, category: "storage", label: "Storage", price: 350, images: [storageImg, detail5], popularity: 78, addedAt: "2026-09-25" }),
  sampleProduct({ n: 2, category: "storage", label: "Storage", price: 220, compareAtPrice: 260, images: [detail5, storageImg], isNew: true, popularity: 58, addedAt: "2026-11-20" }),
  sampleProduct({ n: 1, category: "cleaning", label: "Cleaning", price: 120, images: [cleaningImg, detail3], popularity: 55, addedAt: "2026-10-05" }),
  sampleProduct({ n: 1, category: "lifestyle", label: "Lifestyle", price: 190, images: [lifestyleImg, detail2], bestSeller: true, popularity: 85, addedAt: "2026-08-30" }),
  sampleProduct({ n: 2, category: "lifestyle", label: "Lifestyle", price: 140, images: [detail2, lifestyleImg, detail1], isNew: true, popularity: 62, addedAt: "2026-12-03" }),
];

/** Categories that currently have at least one product. */
export const activeCategories: Category[] = categories.filter((c) =>
  products.some((p) => p.category === c.slug),
);

export const instagramGallery: string[] = [detail1, detail2, detail3, detail4, detail5, detail6];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function isOnSale(product: Product): boolean {
  return product.compareAtPrice !== undefined && product.compareAtPrice > product.price;
}

export function relatedProducts(product: Product, limit = 4): Product[] {
  const same = products.filter((p) => p.category === product.category && p.slug !== product.slug);
  const others = products
    .filter((p) => p.category !== product.category)
    .sort((a, b) => b.popularity - a.popularity);
  return [...same, ...others].slice(0, limit);
}

export type SortKey = "featured" | "popular" | "newest" | "price-asc" | "price-desc";

export const sortOptions: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "popular", label: "Most popular" },
  { value: "newest", label: "Newest arrivals" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

export type ProductFilter = { q?: string; category?: string; sale?: boolean; sort?: string };

export function filterProducts(list: Product[], filter: ProductFilter): Product[] {
  const q = filter.q?.trim().toLowerCase() ?? "";
  const result = list.filter((p) => {
    if (filter.category && p.category !== filter.category) return false;
    if (filter.sale && !isOnSale(p)) return false;
    if (q) {
      const haystack = `${p.name} ${p.description} ${getCategory(p.category)?.name ?? ""}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
  switch (filter.sort) {
    case "popular":
      return result.sort((a, b) => b.popularity - a.popularity);
    case "newest":
      return result.sort((a, b) => b.addedAt.localeCompare(a.addedAt));
    case "price-asc":
      return result.sort((a, b) => a.price - b.price);
    case "price-desc":
      return result.sort((a, b) => b.price - a.price);
    default:
      return result.sort((a, b) => Number(b.featured) - Number(a.featured));
  }
}
