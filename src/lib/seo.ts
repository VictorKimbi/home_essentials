import { site } from "@/data/site";

/** Standard per-page meta tags. */
export function pageMeta(title: string, description: string, options?: { noindex?: boolean }) {
  const fullTitle = title === site.name ? title : `${title} | ${site.name}`;
  return [
    { title: fullTitle },
    { name: "description", content: description },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    ...(options?.noindex ? [{ name: "robots", content: "noindex" }] : []),
  ];
}
