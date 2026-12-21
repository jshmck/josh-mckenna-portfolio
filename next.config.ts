import type { NextConfig } from "next";

import { legacyRedirects } from "./lib/legacy-redirects";

const nextConfig: NextConfig = {
  /* /about -> /info (2026-09-07): the route slug was renamed to match
     the nav's visible "Info" label before the joshmckenna.com cutover,
     while zero external links/SEO equity point at /about — see the
     commit. Permanent (308) so any stray bookmark or shared preview
     link keeps working forever; remove only if the route is ever
     genuinely repurposed. */
  async redirects() {
    return [
      { source: "/about", destination: "/info", permanent: true },
      // Old-site URLs Google still has indexed — see lib/legacy-redirects.ts.
      ...legacyRedirects(),
    ];
  },
  // Everything under public/ was served `max-age=0, must-revalidate`, so
  // every video and raw image cost a conditional round trip on each view
  // — the main reason media felt slow on a phone connection. Artwork is
  // renamed on content swaps (see the media-pipeline note: Next's image
  // cache keys on the URL too), so a week of freshness plus a month of
  // stale-while-revalidate is safe. Scoped to media extensions so the
  // /work/[slug] HTML routes under the same prefixes keep revalidating.
  async headers() {
    return [
      // Private application pages: keep them out of search (each page also
      // sets robots in its metadata). The short URLs are guessable, so this
      // and the missing sitemap entries are all that keep them unlisted.
      // Koto's page is its own thing: separate route, components and assets.
      {
        source: "/koto",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
      // And LEGO's.
      {
        source: "/lego",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
      // The CV and cover letter the LEGO page links to carry a phone number:
      // keep the files out of search as well as the page.
      {
        source: "/lego/:file.pdf",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
      // And Meta's.
      {
        source: "/meta",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
      // And Hot Wheels'. Its own CV and cover letter, kept out of search for
      // the same reason as /lego's (the CV carries a phone number).
      {
        source: "/wheels",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
      {
        source: "/wheels/:file.pdf",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
      // And Haas's. Its own CV and cover letter, kept out of search for the
      // same reason as /lego's (the CV carries a phone number).
      {
        source: "/haas",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
      {
        source: "/haas/:file.pdf",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
      // And Jacober's. No files under it: the CV goes by email.
      {
        source: "/jacober",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
      {
        source:
          "/:dir(work|about|illustrations|logos)/:path*.:ext(mp4|webp|jpg|jpeg|png|svg|avif)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=2592000",
          },
        ],
      },
    ];
  },
  // Shop product photos are fetched live from Big Cartel (lib/shop.ts) and
  // served from their asset host, not public/ — next/image needs the
  // domain allowlisted to optimise them.
  images: {
    // 75 is next/image's default; 90 is for artwork whose grain would be
    // halved by it (ProjectImage.quality).
    qualities: [75, 90],
    // Vercel's free tier meters Image Optimization at 5,000 transformations
    // a month, one per unique (source, width, quality), so every rung in the
    // width ladder is another transformation per image. Next's default
    // ladder is 15 rungs (32-3840); with ~250 source images that alone could
    // cross the cap. These 6 keep what the artwork can use: 1200 is a
    // full-width phone at 3x (390 x 3 = 1170), 2560 is a retina laptop and
    // the lightbox, and only 18 of the ~340 source files are wider than that.
    // The 128 and 384 rungs cover the nav circles, stickers and thumbs.
    deviceSizes: [640, 1200, 1920, 2560],
    imageSizes: [128, 384],
    // A year: artwork is renamed whenever its content changes (see the
    // header comment above), so a cached variant never goes stale, and a
    // re-transform after expiry is a transformation we don't need to pay
    // for. If an asset is ever overwritten in place, purge it with
    // `vercel cache invalidate --srcimg <path>`.
    minimumCacheTTL: 31536000,
    remotePatterns: [
      { protocol: "https", hostname: "assets.bigcartel.com" },
    ],
  },
  // Belt-and-braces behind app/work/[slug]/page.tsx's dynamicParams=false
  // (see its comment): the per-project OG route readFile()s hero art from
  // public/, and if a fallback lambda for it ever comes back, file tracing
  // would again bundle all ~212MB of public/ into every deployment — the
  // exact overflow behind Vercel's 10GB Function Storage alert. All OG
  // images prerender, so no lambda ever needs these files at runtime.
  // Both keys, not just the OG route: the sibling page lambda inherits the
  // segment's trace and was carrying the same 212MB even though the page
  // itself never touches the filesystem.
  //
  // The private application pages are the same story, second round: each of
  // /koto, /lego, /meta, /wheels, /haas and /jacober measure stills with sharp (lib/koto-
  // lightbox.ts) by reading them from public/ at build time, and each was
  // tracing the whole ~202MB of public/ into its function. They prerender
  // static too, so none of it is needed at runtime.
  outputFileTracingExcludes: {
    "app/work/\\[slug\\]/opengraph-image": ["./public/**"],
    "app/work/\\[slug\\]/page": ["./public/**"],
    "app/koto/page": ["./public/**"],
    "app/lego/page": ["./public/**"],
    "app/meta/page": ["./public/**"],
    "app/wheels/page": ["./public/**"],
    "app/haas/page": ["./public/**"],
    "app/jacober/page": ["./public/**"],
  },
};

export default nextConfig;
