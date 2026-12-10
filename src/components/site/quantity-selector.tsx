import { Minus, Plus } from "lucide-react";

import { MAX_QUANTITY } from "@/lib/cart";
import { cn } from "@/lib/utils";

export function QuantitySelector({
  value,
  onChange,
  label,
  className,
}: {
  value: number;
  onChange: (value: number) => void;
  label: string;
  className?: string;
}) {
  const button =
    "inline-flex size-11 items-center justify-center text-foreground transition-colors hover:bg-accent disabled:opacity-40 disabled:hover:bg-transparent";
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("inline-flex items-center rounded-md border border-input bg-card", className)}
    >
      <button type="button" className={button} aria-label="Decrease quantity" disabled={value <= 1} onClick={() => onChange(value - 1)}>
        <Minus className="size-4" />
      </button>
      <span className="min-w-8 text-center text-sm font-medium tabular-nums" aria-live="polite">
        {value}
      </span>
      <button type="button" className={button} aria-label="Increase quantity" disabled={value >= MAX_QUANTITY} onClick={() => onChange(value + 1)}>
        <Plus className="size-4" />
      </button>
    </div>
  );
}
