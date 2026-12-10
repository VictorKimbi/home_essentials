import { createFileRoute, Link } from "@tanstack/react-router";

import aboutImg from "@/assets/about.webp";
import { InstagramIcon } from "@/components/site/icons";
import { Button } from "@/components/ui/button";
import { about, site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: pageMeta(
      "About Us",
      "Nombu Home Essentials is a home and lifestyle store with a passion for beautiful, practical pieces that make a house feel like home.",
    ),
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="container-page grid items-center gap-10 py-12 md:py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="eyebrow">Our story</p>
          <h1 className="mt-3 text-5xl md:text-6xl">A home you love coming back to.</h1>
          <p className="mt-6 font-display text-2xl leading-snug text-foreground/90">{about.intro}</p>
          <div className="mt-6 space-y-4 leading-relaxed text-foreground/80">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="xl" className="uppercase">
              <Link to="/shop">Shop the collection</Link>
            </Button>
            <Button asChild size="xl" variant="outline">
              <a href={site.instagramUrl} target="_blank" rel="noreferrer">
                <InstagramIcon /> Follow our journey
              </a>
            </Button>
          </div>
        </div>
        <img
          src={aboutImg}
          alt="A wooden shelf styled with ceramics, linen towels and glass jars"
          fetchPriority="high"
          width={960}
          height={1200}
          className="aspect-[4/5] w-full rounded-md object-cover"
        />
      </section>

      <section className="bg-secondary/60 py-16 md:py-20">
        <div className="container-page">
          <h2 className="text-4xl md:text-5xl">What we care about</h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {about.values.map((v, i) => (
              <li key={v.title} className="rounded-md border border-border bg-card p-7">
                <p className="font-display text-4xl text-gold">0{i + 1}</p>
                <h3 className="mt-3 text-2xl">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
