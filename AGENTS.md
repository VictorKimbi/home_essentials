<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Business details (WhatsApp numbers, Instagram, email, delivery fee, FAQs, testimonials, About copy) live only in `src/data/site.ts`; components read from it. Why: the owner changes details in one place.
- The catalogue lives only in `src/data/catalog.ts` (categories, products, filtering/sorting helpers); pages never hard-code products. Why: products can be added or removed without touching layouts, and the source can later move to a database behind the same helpers.
- Cart maths is pure in `src/lib/cart.ts` and the WhatsApp order text in `src/lib/whatsapp.ts`, both covered by `src/test/cart.test.ts`. Why: totals and the order message must stay correct.
- Cart and wishlist state come from `useShop()` (`src/hooks/use-shop.tsx`), stored on the device and read after hydration (`ready`). Why: no accounts; avoids SSR mismatches.
- Checkout sends the order through WhatsApp only; no Shopify. A payment provider slots in as another method on `/checkout`. Why: owner's decision.
- Contact and newsletter forms save through server functions in `src/lib/forms.functions.ts` (service-role insert; tables have no public policies). Why: visitors must never read submissions.
- Colours and fonts are tokens in `src/styles.css` (`gold`, `espresso`, `whatsapp`, `sale`, `font-display`); no raw colour classes in components.
- Unknown business facts stay as labelled placeholders (`null` in site config, `sample: true` on products); never invent them.
