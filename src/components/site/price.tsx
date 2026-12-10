import { isOnSale, type Product } from "@/data/catalog";
import { formatZAR } from "@/lib/format";
import { cn } from "@/lib/utils";

export function Price({ product, className }: { product: Product; className?: string }) {
  const sale = isOnSale(product);
  return (
    <p className={cn("flex flex-wrap items-baseline gap-x-2", className)}>
      <span className={cn("font-medium", sale && "text-sale")}>{formatZAR(product.price)}</span>
      {sale && product.compareAtPrice !== undefined ? (
        <span className="text-[0.85em] text-muted-foreground line-through">
          <span className="sr-only">Was </span>
          {formatZAR(product.compareAtPrice)}
        </span>
      ) : null}
    </p>
  );
}
