import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { getProduct } from "@/data/catalog";
import { cartCount, cartSubtotal, clampQuantity, type CartLine } from "@/lib/cart";

type StoredItem = { slug: string; quantity: number };

type ShopContextValue = {
  /** False until the saved cart and wishlist have been read from this device. */
  ready: boolean;
  lines: CartLine[];
  count: number;
  subtotal: number;
  addToCart: (slug: string, quantity?: number) => void;
  setQuantity: (slug: string, quantity: number) => void;
  removeFromCart: (slug: string) => void;
  clearCart: () => void;
  wishlist: string[];
  isWished: (slug: string) => boolean;
  toggleWish: (slug: string) => boolean;
};

const CART_KEY = "nombu-cart-v1";
const WISHLIST_KEY = "nombu-wishlist-v1";

const ShopContext = createContext<ShopContextValue | null>(null);

function readStoredItems(): StoredItem[] {
  try {
    const raw: unknown = JSON.parse(window.localStorage.getItem(CART_KEY) ?? "[]");
    if (!Array.isArray(raw)) return [];
    const items: StoredItem[] = [];
    for (const entry of raw as unknown[]) {
      if (typeof entry !== "object" || entry === null) continue;
      const { slug, quantity } = entry as Record<string, unknown>;
      if (typeof slug === "string" && typeof quantity === "number" && getProduct(slug)) {
        items.push({ slug, quantity: clampQuantity(quantity) });
      }
    }
    return items;
  } catch {
    return [];
  }
}

function readStoredWishlist(): string[] {
  try {
    const raw: unknown = JSON.parse(window.localStorage.getItem(WISHLIST_KEY) ?? "[]");
    if (!Array.isArray(raw)) return [];
    return (raw as unknown[]).filter((s): s is string => typeof s === "string" && !!getProduct(s));
  } catch {
    return [];
  }
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [items, setItems] = useState<StoredItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);

  useEffect(() => {
    setItems(readStoredItems());
    setWishlist(readStoredWishlist());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(items));
      window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // Storage can be unavailable (private mode); the cart then lasts for this visit only.
    }
  }, [ready, items, wishlist]);

  const addToCart = useCallback((slug: string, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.slug === slug);
      if (existing) {
        return prev.map((i) =>
          i.slug === slug ? { ...i, quantity: clampQuantity(i.quantity + quantity) } : i,
        );
      }
      return [...prev, { slug, quantity: clampQuantity(quantity) }];
    });
  }, []);

  const setQuantity = useCallback((slug: string, quantity: number) => {
    setItems((prev) =>
      prev.map((i) => (i.slug === slug ? { ...i, quantity: clampQuantity(quantity) } : i)),
    );
  }, []);

  const removeFromCart = useCallback((slug: string) => {
    setItems((prev) => prev.filter((i) => i.slug !== slug));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const toggleWish = useCallback(
    (slug: string) => {
      const adding = !wishlist.includes(slug);
      setWishlist((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));
      return adding;
    },
    [wishlist],
  );

  const value = useMemo<ShopContextValue>(() => {
    const lines: CartLine[] = [];
    for (const item of items) {
      const product = getProduct(item.slug);
      if (product) lines.push({ product, quantity: item.quantity });
    }
    return {
      ready,
      lines,
      count: cartCount(lines),
      subtotal: cartSubtotal(lines),
      addToCart,
      setQuantity,
      removeFromCart,
      clearCart,
      wishlist,
      isWished: (slug: string) => wishlist.includes(slug),
      toggleWish,
    };
  }, [ready, items, wishlist, addToCart, setQuantity, removeFromCart, clearCart, toggleWish]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop(): ShopContextValue {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside <ShopProvider>");
  return ctx;
}
