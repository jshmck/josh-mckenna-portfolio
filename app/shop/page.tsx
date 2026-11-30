import type { Metadata } from "next";

import { ShopGrid } from "@/components/shop/shop-grid";
import { InlineIcon } from "@/components/ui/inline-icon";
import { PageEndCard } from "@/components/ui/page-end-card";
import { Reveal } from "@/components/ui/reveal";
import { pageMeta } from "@/lib/page-meta";

export const metadata: Metadata = pageMeta({
  path: "/shop",
  title: "Shop",
  description:
    "Prints, stickers and other small things.",
});

/**
 * Commerce channel is Big Cartel. This page is a window onto it, not a
 * storefront of its own: ShopGrid fetches the live catalogue client-side
 * (lib/shop.ts), and each buyable card links out to Big Cartel to check
 * out. Adding a product, changing a price or marking something sold out
 * happens in Big Cartel and shows up here with no rebuild.
 *
 * Reactivated 2026-11 after being archived (nothing to sell yet). The
 * waitlist form that fronted the page while the shop was closed is no
 * longer rendered; its component and /api/waitlist route are still in the
 * tree in case the shop closes again.
 */

export default function ShopPage() {
  return (
    <PageEndCard>
      <div className="mx-auto max-w-frame px-6 pb-20 pt-8 md:px-gutter">
        <div className="mx-auto max-w-xl text-center">
          {/* Same fade + rise as Info's intro paragraph. */}
          <Reveal>
            <h1 className="type-heading text-ink">
              Prints, stickers and other small things{" "}
              <InlineIcon name="brush" />
            </h1>
            {/* Christmas 2026 only: Dot to Dot's print-only ordering
                deadlines (UK and US 14 December, EU 11 December). Static
                copy rather than a date check, so nothing time-dependent
                renders. Delete this paragraph after 14 December. */}
            <p className="type-lede mt-5 text-ink-muted">
              Want it for Christmas? Order by 14&nbsp;December for the UK and
              US, or 11&nbsp;December for the EU.
            </p>
          </Reveal>
        </div>

        <ShopGrid />
      </div>
    </PageEndCard>
  );
}
