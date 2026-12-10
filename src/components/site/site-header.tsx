import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag } from "lucide-react";

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { activeCategories } from "@/data/catalog";
import { primaryWhatsApp, site } from "@/data/site";
import { useShop } from "@/hooks/use-shop";
import { whatsappLink } from "@/lib/whatsapp";
import { InstagramIcon, WhatsAppIcon } from "./icons";

const iconButton =
  "relative inline-flex size-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring";

const navLink =
  "text-sm tracking-wide text-foreground/80 transition-colors hover:text-foreground data-[status=active]:text-foreground data-[status=active]:underline underline-offset-8 decoration-gold";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { count, wishlist, ready } = useShop();
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="bg-espresso text-espresso-foreground">
        <p className="container-page py-2 text-center text-xs tracking-wide">
          Order easily on WhatsApp ·{" "}
          <a
            className="underline underline-offset-4"
            href={whatsappLink(primaryWhatsApp.number, `Hi ${site.name}! I'd like to place an order.`)}
            target="_blank"
            rel="noreferrer"
          >
            {primaryWhatsApp.display}
          </a>
        </p>
      </div>
      <div className="container-page grid h-16 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 md:h-20 md:grid-cols-[minmax(0,1fr)_auto]">
        <div className="flex items-center md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className={iconButton} aria-label="Open menu">
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="left" className="w-[85vw] max-w-sm overflow-y-auto bg-background">
              <SheetHeader>
                <SheetTitle className="font-display text-2xl">{site.shortName}</SheetTitle>
                <SheetDescription>Home Essentials</SheetDescription>
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col px-4 pb-8">
                {[
                  { to: "/", label: "Home" },
                  { to: "/shop", label: "Shop all" },
                  { to: "/about", label: "About us" },
                  { to: "/contact", label: "Contact" },
                  { to: "/wishlist", label: "Wishlist" },
                  { to: "/cart", label: "Cart" },
                ].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={close}
                    className="border-b border-border py-4 font-display text-xl"
                  >
                    {item.label}
                  </Link>
                ))}
                <p className="eyebrow mt-6">Shop by category</p>
                {activeCategories.map((c) => (
                  <Link
                    key={c.slug}
                    to="/shop"
                    search={{ category: c.slug }}
                    onClick={close}
                    className="py-3 text-sm text-foreground/80"
                  >
                    {c.name}
                  </Link>
                ))}
                <div className="mt-6 flex flex-col gap-3">
                  <a
                    href={whatsappLink(primaryWhatsApp.number, `Hi ${site.name}!`)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-whatsapp text-sm font-medium text-whatsapp-foreground"
                  >
                    <WhatsAppIcon className="size-5" /> Chat on WhatsApp
                  </a>
                  <a
                    href={site.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-input text-sm font-medium"
                  >
                    <InstagramIcon className="size-5" /> {site.instagramHandle}
                  </a>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>

        <Link to="/" className="flex min-w-0 flex-col leading-none md:items-start" aria-label={`${site.name} home`}>
          <span className="truncate font-display text-2xl font-semibold tracking-wide md:text-3xl">
            {site.shortName}
          </span>
          <span className="text-[0.6rem] uppercase tracking-[0.32em] text-muted-foreground">
            Home Essentials
          </span>
        </Link>

        <div className="flex items-center gap-1 md:gap-6">
          <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
            <Link to="/" className={navLink} activeOptions={{ exact: true }}>
              Home
            </Link>
            <Link to="/shop" className={navLink}>
              Shop
            </Link>
            <Link to="/about" className={navLink}>
              About
            </Link>
            <Link to="/contact" className={navLink}>
              Contact
            </Link>
          </nav>
          <div className="flex items-center">
            <Link to="/shop" className={`${iconButton} hidden sm:inline-flex`} aria-label="Search products">
              <Search className="size-5" />
            </Link>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className={`${iconButton} hidden sm:inline-flex`}
              aria-label="Nombu Home Essentials on Instagram"
            >
              <InstagramIcon className="size-5" />
            </a>
            <Link to="/wishlist" className={iconButton} aria-label={`Wishlist, ${ready ? wishlist.length : 0} items`}>
              <Heart className="size-5" />
              {ready && wishlist.length > 0 ? <CountBadge value={wishlist.length} /> : null}
            </Link>
            <Link to="/cart" className={iconButton} aria-label={`Cart, ${ready ? count : 0} items`}>
              <ShoppingBag className="size-5" />
              {ready && count > 0 ? <CountBadge value={count} /> : null}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

function CountBadge({ value }: { value: number }) {
  return (
    <span
      aria-hidden="true"
      className="absolute right-0.5 top-0.5 inline-flex min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[0.65rem] font-medium leading-5 text-primary-foreground"
    >
      {value}
    </span>
  );
}
