import { Link } from "@tanstack/react-router";

import { activeCategories } from "@/data/catalog";
import { primaryWhatsApp, site } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";
import { InstagramIcon, WhatsAppIcon } from "./icons";

export function SiteFooter() {
  return (
    <footer className="bg-espresso text-espresso-foreground">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-3xl font-semibold">{site.shortName}</p>
          <p className="text-[0.6rem] uppercase tracking-[0.32em] opacity-70">Home Essentials</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed opacity-80">
            Beautiful, practical essentials to make your house feel like home.
          </p>
          <div className="mt-5 flex gap-2">
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Follow us on Instagram"
              className="inline-flex size-11 items-center justify-center rounded-full border border-espresso-foreground/30 transition-colors hover:bg-espresso-foreground/10"
            >
              <InstagramIcon className="size-5" />
            </a>
            <a
              href={whatsappLink(primaryWhatsApp.number, `Hi ${site.name}!`)}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat to us on WhatsApp"
              className="inline-flex size-11 items-center justify-center rounded-full border border-espresso-foreground/30 transition-colors hover:bg-espresso-foreground/10"
            >
              <WhatsAppIcon className="size-5" />
            </a>
          </div>
        </div>

        <nav aria-label="Shop categories">
          <p className="text-xs uppercase tracking-[0.22em] opacity-70">Shop</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link to="/shop" className="opacity-85 hover:opacity-100">
                All products
              </Link>
            </li>
            {activeCategories.map((c) => (
              <li key={c.slug}>
                <Link to="/shop" search={{ category: c.slug }} className="opacity-85 hover:opacity-100">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Information">
          <p className="text-xs uppercase tracking-[0.22em] opacity-70">Information</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link to="/about" className="opacity-85 hover:opacity-100">
                About us
              </Link>
            </li>
            <li>
              <Link to="/contact" className="opacity-85 hover:opacity-100">
                Contact & FAQ
              </Link>
            </li>
            <li>
              <Link to="/wishlist" className="opacity-85 hover:opacity-100">
                Wishlist
              </Link>
            </li>
            <li>
              <Link to="/cart" className="opacity-85 hover:opacity-100">
                Cart
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="text-xs uppercase tracking-[0.22em] opacity-70">Get in touch</p>
          <ul className="mt-4 space-y-3 text-sm">
            {site.whatsapp.map((w) => (
              <li key={w.number}>
                <a
                  href={whatsappLink(w.number, `Hi ${site.name}!`)}
                  target="_blank"
                  rel="noreferrer"
                  className="opacity-85 hover:opacity-100"
                >
                  WhatsApp {w.display}
                </a>
              </li>
            ))}
            <li>
              <a href={site.instagramUrl} target="_blank" rel="noreferrer" className="opacity-85 hover:opacity-100">
                {site.instagramHandle}
              </a>
            </li>
            <li className="opacity-70">{site.email ?? "Email: to be added"}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-espresso-foreground/15">
        <p className="container-page py-5 text-center text-xs opacity-70">
          © {new Date().getFullYear()} {site.name}. All prices in South African Rand (ZAR).
        </p>
      </div>
    </footer>
  );
}
