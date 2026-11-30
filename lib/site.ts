/**
 * Single source of truth for site-wide chrome: navigation, contact details and
 * footer utilities. The nav and footer both read from here so a link is never
 * defined twice.
 */

export type NavLink = {
  label: string;
  href: string;
};

export const siteConfig = {
  name: "Josh McKenna",
  shortName: "Josh",
  role: "Illustrator",
  /** TODO(josh): confirm city before launch — placeholder in the wireframe. */
  location: "London",
  tagline: "Drawings that misbehave.",
  description:
    "Josh McKenna is a British illustrator behind Instagram's Pride sticker, working across character design, brand campaigns, editorial and car art.",
  email: "hello@joshmckenna.com",
  instagram: {
    handle: "@jshmck",
    url: "https://www.instagram.com/jshmck/?hl=en",
  },
  x: {
    handle: "@jshmck",
    url: "https://x.com/jshmck",
  },
  linkedin: {
    url: "https://www.linkedin.com/in/joshmckennna/",
  },
  threads: {
    handle: "@jshmck",
    url: "https://www.threads.com/@jshmck",
  },
  behance: {
    url: "https://www.behance.net/joshmckennna",
  },
  figma: {
    url: "https://www.figma.com/@joshmckenna",
  },
  /** Used for absolute OG image + canonical URLs. */
  url: "https://joshmckenna.com",
  /** Big Cartel store — see lib/shop.ts. Store itself decides per-product
   *  whether something's actually buyable (`status: "active"`); this is
   *  just where to find it. */
  shop: {
    subdomain: "joshmckenna",
    url: "https://joshmckenna.bigcartel.com",
  },
} as const;

/* Deviates from the original Figma nav (node 85:420, HOME · WORK · INFO ·
   CONTACT on the left with SHOP + CART on the far right) — Josh moved Shop
   into the left-hand group, then dropped the "Home" label entirely to cut
   down on wordiness: the small "jM" wordmark rendered separately in
   nav.tsx (not part of this list) is the home link now. Shop sits between
   Work and Info rather than next to Home/Work specifically because that
   pair merges on scroll (see nav.tsx's MERGE_ENTER/EXIT — Home flows into
   Work with no click), so Shop sits in the one slot that doesn't split
   that pairing. The Cart circle on the far right went when the Shop was
   archived and hasn't come back with it: checkout happens on Big Cartel,
   so there's no on-site cart to point at. INFO points at /about — the
   "info" label, same page. */
export const navLinks: NavLink[] = [
  { label: "Work", href: "/work" },
  { label: "Shop", href: "/shop" },
  { label: "Info", href: "/info" },
  { label: "Contact", href: "/contact" },
];

/** Marquee words for the homepage band. Repeated in-component to loop. */
export const marqueeWords = ["ALWAYS DRAWING", "NEVER STILL"] as const;

/** Footer-only legal links, separate from the primary nav above. */
export const legalLinks: NavLink[] = [
  { label: "Privacy.", href: "/privacy" },
  { label: "Terms.", href: "/terms" },
];
