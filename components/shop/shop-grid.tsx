"use client";

import { useEffect, useState } from "react";

import { Plate } from "@/components/ui/plate";
import {
  checkoutUrl,
  fetchShopProducts,
  formatPrice,
  isBuyable,
  isSoldOut,
  sortByCategory,
  type BigCartelProduct,
} from "@/lib/shop";

/**
 * Live product grid, fetched client-side straight from Big Cartel (see
 * lib/shop.ts) — the page itself still prerenders static; only this
 * component talks to the network, after mount.
 *
 * Renders nothing (silently) on fetch failure or an empty catalogue, so a
 * Big Cartel hiccup or a store with nothing listed yet just leaves the
 * waitlist copy above it standing alone, rather than showing an error
 * where a product grid should be.
 */
export function ShopGrid() {
  const [products, setProducts] = useState<BigCartelProduct[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchShopProducts()
      .then((data) => {
        if (!cancelled) setProducts(data);
      })
      .catch(() => {
        if (!cancelled) setProducts([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!products || products.length === 0) return null;

  // Small top margin: the listing photos carry their own around each print.
  return (
    <ul className="mt-8 grid gap-x-2 gap-y-6 md:grid-cols-2 lg:grid-cols-4">
      {sortByCategory(products).map((product) => {
        const buyable = isBuyable(product);
        const soldOut = isSoldOut(product);
        const image = product.images[0];
        const status = buyable ? null : soldOut ? "Sold out" : "Coming soon";

        const card = (
          <>
            <div className="relative">
              <Plate
                image={{
                  ratio: "4/5",
                  alt: product.name,
                  src: image?.url,
                }}
                sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 25vw"
                // Eager, not lazy: on a phone the grid is one column, so
                // the lower posters sit several screens down and the
                // browser's short lazy threshold left them unrequested
                // until you'd nearly reached them — blank frames for ~1s
                // after a quick scroll (measured on the live site, iPhone
                // emulation). Eight ~40KB WebPs is a fair price; revisit
                // if the catalogue grows past a couple of dozen.
                loading="eager"
                className={!buyable ? "opacity-40" : undefined}
              />
              {status && (
                // Dead centre of the faded image, per Josh -- reads as a
                // state overlay (the classic "sold out" treatment) rather
                // than a floating tag. Earlier corner-pinned and top-edge
                // placements both clashed with the frame's 40px radius.
                // Same font/size/padding recipe as the Work filter pills
                // and the waitlist/HOWDY buttons (font-grotesque, not
                // type-label's Space Mono) so it reads as the same chip;
                // bg-canvas stays, unlike those, since this is the one
                // pill sitting on a photo rather than the page background.
                <span className="font-grotesque absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink bg-canvas px-4 py-[9.5px] text-[11px] leading-none font-semibold uppercase tracking-[0.02em] text-ink-muted text-trim-caps">
                  {status}
                </span>
              )}
            </div>
            {/* The listing photos share the page colour, so the caption
                lines up with the print inside them, not with the card:
                19% is the photo's side margin, and the pull upwards takes
                back most of its bottom margin. Both scale with card width. */}
            <div className="relative -mt-[12%] flex flex-col gap-1 px-[19%]">
              <p className="font-body text-[15px] font-medium text-ink">
                {product.name}
              </p>
              <p className="type-label text-ink-muted">
                {formatPrice(product)}
              </p>
            </div>
          </>
        );

        return (
          <li key={product.id}>
            {buyable ? (
              <a
                href={checkoutUrl(product)}
                className="block transition-opacity hover:opacity-80"
              >
                {card}
              </a>
            ) : (
              card
            )}
          </li>
        );
      })}
    </ul>
  );
}
