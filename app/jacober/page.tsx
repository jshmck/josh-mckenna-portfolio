import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { HoverImage } from "@/components/work/hover-image";

import {
  MOBELWAGEN_FORMATS,
  NOMAD_FORMATS,
  PhoneRow,
} from "@/components/ads/ad-phones";
import { LbTile } from "@/components/koto/lightbox-tile";
import {
  Block,
  Row,
  Section,
  StillRow,
  StillTile,
} from "@/components/koto/page-parts";
import { ProjectLightboxProvider } from "@/components/work/project-lightbox-context";
import { ProjectVideo } from "@/components/work/project-video";
import { createLightbox, img } from "@/lib/koto-lightbox";
import { getProject, type ProjectImage } from "@/lib/projects";
import { siteConfig } from "@/lib/site";

/**
 * Private page for a job application (Jacober Creative, Brand Designer &
 * Illustrator, Miami Beach). Unlisted, noindex + nofollow (page metadata and
 * an X-Robots-Tag header in next.config.ts), not in the sitemap. A static
 * site has no auth, so this is "unlisted", not "secret".
 *
 * A clone of /wheels (same building blocks), reordered brand-first for a
 * branding and illustration studio and kept light on cars. The posting asks
 * for logos and identity systems carried across collateral, plus original
 * illustration, so the LA Pride identity system leads, then the packaging
 * (Piper-Heidsieck, Bombay Sapphire, the Gipsy Hill COOLADA can, Kiehl's),
 * then the Google Allo Pride stickers (the pitch mentions the set, so the
 * page shows it). The Nomad 505 Touring launch (a brand toolkit) and the
 * static ads for the same client follow, then the VOXI and Wagamama
 * campaigns. The cars that were on /wheels (the 911 Dakar, Team Yamato, the
 * 2CV special editions) are left to the main portfolio, and More is brand
 * and illustration work only.
 *
 * No CV or cover letter buttons: the application goes by email with the CV
 * attached, so this page is only the portfolio link. Availability
 * (relocation with sponsorship, or freelance) is deliberately left to that
 * email rather than stated here.
 */
export const metadata: Metadata = {
  title: "Josh McKenna — for Jacober Creative",
  description: "Selected work by Josh McKenna.",
  robots: { index: false, follow: false, nocache: true },
  // Own link preview (see opengraph-image.tsx next to this file); without
  // these the site's generic title and description would sit under it.
  openGraph: {
    title: "Josh McKenna — for Jacober Creative",
    description: "Selected work by Josh McKenna.",
  },
  twitter: {
    title: "Josh McKenna — for Jacober Creative",
    description: "Selected work by Josh McKenna.",
  },
};

const FIVE_OH_FIVE = [
  img(
    "nomad-wheels-505-livery",
    "07-livery-sheet-v6",
    "4/5",
    "Livery sheet: front, rear and both sides",
  ),
  img(
    "nomad-wheels-505-livery",
    "03-desert-side-profile",
    "3/2",
    "The Land Cruiser in profile at speed, livery side-on",
  ),
  img(
    "nomad-wheels-505-livery",
    "05-helmet-door",
    "3/2",
    "Right side, matching livery: Josh wearing a custom race suit with the logos applied",
  ),
  img(
    "nomad-wheels-505-livery",
    "06-apparel",
    "3/2",
    "Apparel with the livery graphics, front and back",
  ),
  img(
    "nomad-wheels-505-livery",
    "01-nomad-505",
    "4/5",
    "The full print-ready livery artwork",
  ),
  img(
    "nomad-wheels-505-livery",
    "01-socials-02",
    "1/1",
    "505 Touring release event flyer",
  ),
];

const LA_PRIDE = [
  img(
    "la-pride",
    "01-la-pride-4x5-centred",
    "4/5",
    "The L.A. Pride 2024 logomark: an L and an A built out of illustrated characters",
  ),
  img(
    "la-pride",
    "23-key-art-stage-banner",
    "3/2",
    "The key art across the main stage",
  ),
  img(
    "la-pride",
    "05-wayfinding-totem",
    "16/10",
    "Wayfinding totem, main stage and food village",
  ),
  img(
    "la-pride",
    "25-entrance-bronco-totem",
    "3/2",
    "The orange entrance totem, with the green Bronco and the rainbow",
  ),
  img("la-pride", "06-merch-rail", "16/10", "Merch — hoodie, tee and cap"),
  img(
    "la-pride",
    "10-wristbands",
    "16/10",
    "Wristbands, VIP and general admission",
  ),
];

const PIPER = [
  img(
    "piper-heidsieck",
    "02-flat-wrap-v2",
    "183/200",
    "The flat wrap artwork, before it went round the tin",
  ),
  img(
    "piper-heidsieck",
    "01-tin-v2",
    "9/16",
    "The finished tin, beside the bottle",
  ),
];

/** Per-tile crop focus for the portrait tiles, keyed by a fragment of the
 *  file name. The wayfinding photo has its blue map at ~66% across, so 85%
 *  centres a 4/5 crop on it (the default 50% showed mostly grass). */
const LA_PRIDE_FOCUS: Record<string, string> = {
  "05-wayfinding-totem": "85% center",
  // Centres the green Bronco (~48% across) in the portrait crop.
  "25-entrance-bronco-totem": "48% center",
};

const BOMBAY_BOTTLES = [
  img(
    "bombay-sapphire",
    "07-bottles-wide",
    "4/3",
    "Fifty hand-finished bottles, ready to go",
  ),
  img(
    "bombay-sapphire",
    "08-bottles-macro",
    "4/3",
    "Bottle detail, botanicals from the Grains of Paradise",
  ),
];

/** Gipsy Hill's COOLADA can: the photos Josh posted, cropped to 4/5. */
const GIPSY_HILL = [
  img("gipsy-hill-coolada", "01-coolada-pineapple", "4/5", "The COOLADA can beside a pineapple and a Piña Colada"),
  img("gipsy-hill-coolada", "02-coolada-sky", "4/5", "The COOLADA can against a blue sky"),
  img("gipsy-hill-coolada", "03-coolada-cans", "4/5", "Two COOLADA cans against a blue sky"),
];

/** Google Allo's Pride sticker set, 2017: the overview sheet (a transparent
 *  cut-out) and four stickers. The project is archived from the public site,
 *  so the section has no Project link; the files are public/work/its-all-love. */
const GOOGLE = [
  img(
    "its-all-love",
    "01-overview-01",
    "1/1",
    "The full 24-sticker Pride set for Google Allo, 2017",
  ),
  img("its-all-love", "04-hero-light", "1/1", "Four stickers from the set"),
];

/** Kiehl's 2023 Pride campaign: the limited-edition jar, then two of the
 *  character sheets. */
const KIEHLS = [
  img(
    "kiehls-trevor-project",
    "01-kiehls-trevor-project-face-cream-ultra-facial-cream",
    "1/1",
    "Limited-edition Ultra Facial Cream in the Pride packaging",
  ),
  img("kiehls-trevor-project", "02-characters-1", "1/1", "The cast of characters"),
  img("kiehls-trevor-project", "03-characters-2", "1/1", "More of the cast"),
];

/** VOXI's 2019 Pride campaign: the banner with the whole cast, then the same
 *  characters on a phone case, on pin badges and as a square tile. */
const VOXI = [
  img("voxi-pride", "01-banner", "2400/713", "The full VOXI Pride cast, as a banner"),
  img("voxi-pride", "07-phone", "1/1", "VOXI × Josh McKenna, on a phone case"),
  img("voxi-pride", "08-pins", "1/1", "The artwork on pin badges"),
  img("voxi-pride", "06-vox-12", "1/1", "Endless Love: the kiss"),
];

/** Wagamama's Pride windows: Marble Arch and Old Street, the artwork itself
 *  (two versions), then the Brighton install. */
const WAGAMAMA = [
  img("wagamama-pride", "04-marble-arch", "3/2", "The window at Wagamama's Marble Arch"),
  img("wagamama-pride", "03-old-street", "5/3", "The window at Wagamama's Old Street"),
  img("wagamama-pride", "02-proud-beyond-pride-full-hr", "16/9", "The full Proud beyond Pride artwork"),
  img("wagamama-pride", "01-brighton-hr-v2", "16/9", "The full Wagamama Brighton Pride artwork"),
  img("wagamama-pride", "06-window-install", "1/1", "The finished window, installed at Wagamama Brighton"),
];

/* Each section's small deliverables line opens with its discipline
   ("Graphic design", "Illustration", ...) in text-ink, so a reviewer hiring
   a graphic designer can see at a glance which pieces are which. Tags are
   Josh's own calls, set inline on each section below. */

/** More work, linked out to its own page rather than re-shown here. */
/** The paragraph under each section's frames: one measure (about 60
 *  characters, left on the frame's edge) and one gap, the same in every
 *  section. */
const BLURB = "type-lede mt-6 max-w-[60ch] text-ink";

/** Shorter than this and a write-up stays one column. */
const LONG_BLURB = 230;
/** The shorter column has to hold at least this share of the text, or two
 *  columns would be one full and one near-empty. */
const MIN_COLUMN_SHARE = 0.33;

/**
 * The write-up under a project. A long one runs in two columns from xl, like
 * the intro, so it uses the width instead of sitting in a 60ch strip on the
 * left. The second column starts at the sentence boundary that splits the text
 * most evenly (a sentence never runs across the gap); a write-up with no
 * boundary that splits it fairly (one very long sentence and one short one)
 * stays in one column. Text only, so the split is the same on server and client.
 */
function Blurb({ children }: { children: string }) {
  const text = children.trim();
  const sentences = text.split(/(?<=[.!?])\s+/);

  let at = 0;
  let closest = Infinity;
  let before = 0;
  for (let i = 1; i < sentences.length; i++) {
    before += sentences[i - 1].length + 1;
    const off = Math.abs(text.length / 2 - before);
    if (off < closest) {
      closest = off;
      at = i;
    }
  }
  const first = sentences.slice(0, at).join(" ");
  const second = sentences.slice(at).join(" ");
  const shorter = Math.min(first.length, second.length);
  const split =
    text.length >= LONG_BLURB && at > 0 && shorter / text.length >= MIN_COLUMN_SHARE;

  if (!split) return <p className={BLURB}>{text}</p>;
  return (
    <p className={`${BLURB} xl:max-w-none xl:columns-2 xl:gap-x-8`}>
      {first}{" "}
      <span className="xl:block xl:break-before-column">{second}</span>
    </p>
  );
}

/** The skills each piece shows, as a line under its write-up. Worded the way
 *  the CV and cover letter word the same work; tools stay in the intro's
 *  facts line rather than repeating on every project. */
function Skills({ items }: { items: string[] }) {
  return (
    <p className="type-label mt-4 text-ink">Skills · {items.join(" · ")}</p>
  );
}

const MORE: {
  slug: string;
  /** Overrides the project's own card image. */
  image?: ProjectImage;
  /** CSS object-position for the 4/5 crop. */
  position?: string;
  /** The hover preview, when it should differ from the project's own next
   *  picture. */
  hover?: ProjectImage;
  /** CSS object-position for the hover image's 4/5 crop. */
  hoverPosition?: string;
  /** A clip that fades in on hover, in place of a still. */
  hoverVideo?: { src: string; poster: string; alt: string };
  /** A silent looping clip in place of the still (the image is its poster). */
  video?: string;
  /** Caption, when "client · title" isn't right (personal pieces name the
   *  brand they're drawn for). */
  label?: string;
}[] = [
  {
    slug: "instagram-sticker",
    // The sticker set on a phone, not the sticker character: it's the
    // clearest "what was this" shot. 16/9 source; 55% centres the phone in
    // the 4/5 crop.
    image: {
      src: "/work/instagram-sticker/05-sticker-set-hr.webp",
      ratio: "16/9",
      alt: "The Instagram Pride sticker set open on a phone",
    },
    position: "55% center",
    // The sticker animation on the light pink background, as on the /work
    // card, instead of a second still.
    hoverVideo: {
      src: "/work/instagram-sticker/11-sticker-animation.mp4",
      poster: "/work/instagram-sticker/11-sticker-animation-poster.webp",
      alt: "The Instagram Pride sticker moving on a light pink background",
    },
  },
  {
    slug: "levis-rainbow-rodeo",
    image: {
      src: "/work/levis-rainbow-rodeo/02-pins-trio.webp",
      ratio: "2/3",
      alt: "The three Rainbow Rodeo enamel pins",
    },
  },
  {
    slug: "hsbc-pride-logo",
    label: "HSBC · Pride logo",
  },
  {
    slug: "mr-porter-miami-invites",
    label: "Mr Porter · Miami invites",
  },
  {
    slug: "ual-welcome-booklets",
    label: "UAL · Welcome booklets",
  },
  {
    slug: "vogue-sun-tan",
    label: "Vogue · Spot illustrations",
  },
];

export default async function JacoberPage() {
  const nomad = getProject("nomad-wheels-505-livery");
  const laPrideProject = getProject("la-pride");
  const piper = getProject("piper-heidsieck");
  const bombay = getProject("bombay-sapphire");
  const kiehls = getProject("kiehls-trevor-project");
  const voxi = getProject("voxi-pride");
  const wagamama = getProject("wagamama-pride");

  const { lightbox, stills } = createLightbox();

  // Registered in visual order, so the lightbox arrows follow the page: LA
  // Pride, the packaging (Kiehl's last), the Google stickers, the 505, then
  // VOXI and Wagamama. Move these calls with the sections.
  const laPrideStills = await stills(LA_PRIDE);
  const piperStills = await stills(PIPER);
  const bombayStills = await stills(BOMBAY_BOTTLES);
  const gipsyStills = await stills(GIPSY_HILL);
  const kiehlsStills = await stills(KIEHLS);
  const googleStills = await stills(GOOGLE);
  const nomadStills = await stills(FIVE_OH_FIVE);
  const voxiStills = await stills(VOXI);
  const wagamamaStills = await stills(WAGAMAMA);

  const more = MORE.flatMap((item) => {
    const project = getProject(item.slug);
    return project ? [{ ...item, project }] : [];
  });

  return (
    <ProjectLightboxProvider images={lightbox}>
      <main className="mx-auto max-w-frame px-6 pb-32 pt-8 md:px-gutter">
        <h1 className="type-label text-ink-muted">Josh McKenna · For Jacober Creative</h1>
        {/* Two columns from xl, so the longer intro uses the width instead of
            sitting in a 60ch strip on the left (about 50 characters a line
            each); one column of the usual measure below that. The second
            column starts at "I was creative lead" (a forced break), so a
            sentence never runs across the gap between the columns. */}
        <p className="type-lede mt-6 max-w-[60ch] text-ink xl:max-w-none xl:columns-2 xl:gap-x-8">
          I&apos;m a brand designer and illustrator in London. I studied
          Illustration at Falmouth, and I&apos;ve been freelance since 2014 for
          clients including Apple, Instagram, Google and Levi&apos;s. Since
          2024 I&apos;ve also been the graphic designer at Allied Wheel
          Components, the aftermarket wheel company behind Nomad, Raceline and
          Möbelwagen.{" "}
          <span className="xl:block xl:break-before-column">
            I was creative lead on LA Pride 2024, developing a complete visual
            identity across logo, custom typography, wayfinding, stage screens
            and wristbands. I worked closely with the printers on
            Piper-Heidsieck&apos;s limited-edition Pride tin. I also
            hand-painted fifty Bombay Sapphire bottles and drew the can for
            Gipsy Hill&apos;s COOLADA.
          </span>
        </p>

        {/* The CV's own facts, for a reviewer who stops here: where, how
            long, the skills and the tools. All of it is lifted from the CV;
            change it there first. */}
        <div className="mt-8 grid gap-6 xl:grid-cols-2 xl:gap-x-8">
          <dl className="grid grid-cols-[6.5rem_1fr] items-baseline gap-x-4 gap-y-3 text-ink">
            <dt className="type-label">Based</dt>
            <dd className="type-lede">London</dd>
            <dt className="type-label">Experience</dt>
            <dd className="type-lede">12 years&apos; professional experience</dd>
            <dt className="type-label">Skills</dt>
            <dd className="type-lede">
              Visual identity, brand systems, illustration, packaging,
              production-ready files
            </dd>
            <dt className="type-label">Tools</dt>
            <dd className="type-lede">
              Illustrator, Photoshop, InDesign (Adobe Certified Expert), Figma,
              Cavalry, Procreate
            </dd>
          </dl>
        </div>

        <Section first>
          <Block bold label="LA Pride · Visual system" href="/work/la-pride">
            {laPrideProject && (
              <p className="type-label mb-4 text-ink-muted">
                <span className="text-ink">Graphic design · Illustration</span> · {laPrideProject.deliverables}
              </p>
            )}
            {/* The logomark introduces the section as the first tile of the
                row; every tile is a tall 4/5 portrait. */}
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
              {laPrideStills.map((still) => (
                <LbTile
                  key={still.src}
                  index={still.lb}
                  label={still.alt}
                  className="relative aspect-[4/5] overflow-hidden rounded-frame bg-placeholder"
                >
                  <Image
                    src={still.src}
                    alt={still.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover"
                    style={{
                      objectPosition: Object.entries(LA_PRIDE_FOCUS).find(([key]) =>
                        still.src.includes(key),
                      )?.[1],
                    }}
                  />
                </LbTile>
              ))}
            </div>
            <Blurb>
              I was creative lead on a complete visual system for the festival.
              I drew the characters that became the logo, art-directed designer
              James Junk, with whom I made a custom typeface, and worked with
              the client team and production partners. The system
              ran across wayfinding, signage, maps, stage graphics, vehicle
              graphics, screens, wristbands and merch.
            </Blurb>
            <Skills
              items={[
                "Art direction",
                "Visual identity",
                "Custom typography",
                "Wayfinding",
                "Stage and vehicle graphics",
                "Merchandise",
              ]}
            />
          </Block>
        </Section>

        <Section>
          <Block bold
            label="Limited edition tin · Piper-Heidsieck"
            href="/work/piper-heidsieck"
          >
            {piper && (
              <p className="type-label mb-4 text-ink-muted">
                <span className="text-ink">Illustration · Packaging</span> · {piper.deliverables}
              </p>
            )}
            <Row>
              <StillTile
                still={piperStills[0]}
                sizes="(max-width: 768px) 100vw, 40vw"
              />
              {/* The tin shot is a transparent cut-out: contain it on the
                  canvas, not the brand-blue tile surface the stills use. */}
              <LbTile
                index={piperStills[1].lb}
                label={piperStills[1].alt}
                r={piperStills[1].r}
                className="relative snap-center overflow-hidden rounded-frame bg-canvas"
              >
                <Image
                  src={piperStills[1].src}
                  alt={piperStills[1].alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-contain"
                />
              </LbTile>
            </Row>
            <Blurb>
              A limited-edition Pride tin for Piper-Heidsieck&apos;s Cuvée Brut,
              2024. The artwork is drawn flat and wraps round the tin; the
              finished tin is on the right.
            </Blurb>
            <Skills items={["Packaging", "Illustration", "Working with printers", "Print-ready artwork"]} />
          </Block>
        </Section>

        <Section>
          <Block bold
            label="Bombay Sapphire · Stir Creativity"
            href="/work/bombay-sapphire"
          >
            {bombay && (
              <p className="type-label mb-4 text-ink-muted">
                <span className="text-ink">Illustration · Packaging</span> · {bombay.deliverables}
              </p>
            )}
            {/* Just the bottles, big: the two shots side by side at the full
                frame width. */}
            <div className="grid gap-3 md:grid-cols-2 md:gap-5">
              {bombayStills.map((still) => (
                <LbTile
                  key={still.src}
                  index={still.lb}
                  label={still.alt}
                  className="relative aspect-[4/3] overflow-hidden rounded-frame bg-placeholder"
                >
                  <Image
                    src={still.src}
                    alt={still.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </LbTile>
              ))}
            </div>
            {bombay?.brief[0] && (
              <Blurb>
                {bombay.brief[0]}
              </Blurb>
            )}
            <Skills items={["Hand-painted packaging", "Vinyl details", "Illustration"]} />
          </Block>
        </Section>

        <Section>
          <Block bold label="COOLADA · Gipsy Hill">
            <p className="type-label mb-4 text-ink-muted">
              <span className="text-ink">Illustration · Packaging</span> · Beer can artwork
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:gap-5">
              {gipsyStills.map((still) => (
                <LbTile
                  key={still.src}
                  index={still.lb}
                  label={still.alt}
                  className="relative aspect-[4/5] overflow-hidden rounded-frame bg-placeholder"
                >
                  <Image
                    src={still.src}
                    alt={still.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover"
                  />
                </LbTile>
              ))}
            </div>
            <Blurb>
              Can artwork for COOLADA, Gipsy Hill&apos;s Piña Colada NEIPA
              collab. The brief was tropical vibes.
            </Blurb>
            <Skills items={["Can artwork", "Packaging", "Illustration"]} />
          </Block>
        </Section>

        <Section>
          <Block bold label="Kiehl's · Pride campaign" href="/work/kiehls-trevor-project">
            {kiehls && (
              <p className="type-label mb-4 text-ink-muted">
                <span className="text-ink">Illustration</span> ·{" "}
                {kiehls.deliverables}
              </p>
            )}
            <StillRow
              stills={kiehlsStills}
              sizes="(max-width: 768px) 60vw, 30vw"
            />
            {kiehls?.brief[0] && <Blurb>{kiehls.brief[0]}</Blurb>}
          </Block>
        </Section>

        <Section>
          <Block bold label="Google · Pride stickers">
            <p className="type-label mb-4 text-ink-muted">
              <span className="text-ink">Iconography · Illustration</span> · 24
              stickers · Google Allo · 2017
            </p>
            <Row>
              {/* The overview sheet is a transparent cut-out: contain it on
                  the canvas, like the Piper tin above. */}
              <LbTile
                index={googleStills[0].lb}
                label={googleStills[0].alt}
                r={googleStills[0].r}
                className="relative snap-center overflow-hidden rounded-frame bg-canvas"
              >
                <Image
                  src={googleStills[0].src}
                  alt={googleStills[0].alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain"
                />
              </LbTile>
              <StillTile
                still={googleStills[1]}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </Row>
            <Blurb>
              Twenty-four Pride stickers for Google Allo, all drawn to one
              silhouette. The set won an Applied Arts Award in 2018.
            </Blurb>
          </Block>
        </Section>

        <Section>
          <Block bold
            label="505 Touring launch · Visual toolkit"
            href="/work/nomad-wheels-505-livery"
          >
            {nomad && (
              <p className="type-label mb-4 text-ink-muted">
                <span className="text-ink">Illustration · Graphic design</span> · {nomad.deliverables}
              </p>
            )}
            {/* Drawing and side photo lead, level with each other; the film
                is the second row. */}
            <div className="space-y-3 md:space-y-5">
              <StillRow
                stills={nomadStills.slice(0, 2)}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {nomad?.heroVideo && (
                <ProjectVideo
                  video={{
                    src: nomad.heroVideo.src,
                    alt: nomad.heroVideo.alt,
                    poster: nomad.heroVideo.poster,
                  }}
                  sound
                  ratio="16/9"
                />
              )}
            </div>
            <Blurb>
              A visual toolkit for Nomad Wheels&apos; 505 Touring launch, built
              from a vintage Dakar rally look: the identity, the livery and wrap
              graphics, posters, apparel and a race suit, all prepared as
              production-ready artwork for print and the wrap. The Land Cruiser
              is mine and that&apos;s me driving.
            </Blurb>
            <Skills
              items={[
                "Livery design",
                "Identity and logos",
                "Visual toolkit",
                "Technical drawing",
                "Vehicle graphics",
                "Apparel",
                "Print-ready artwork",
              ]}
            />
          </Block>
          <div className="space-y-3 md:space-y-5">
            <StillRow
              stills={nomadStills.slice(2, 4)}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <StillRow
              stills={nomadStills.slice(4)}
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
        </Section>

        <Section>
          <Block bold label="Graphic design">
            <p className="type-label mb-6 text-ink-muted">
              Allied Wheel Components · Static ads · Graphic elements · Logos
            </p>
            {/* The Tax Return Sale static ads from the Carwow page, each in the
                four formats it ran in on an iPhone: look-only, so they stay
                out of the lightbox. */}
            <div className="space-y-10">
              <div>
                <p className="type-label mb-4 text-ink">Nomad</p>
                <PhoneRow phones={NOMAD_FORMATS} brand="Nomad Tax Return Sale" />
              </div>
              <div>
                <p className="type-label mb-4 text-ink">Möbelwagen</p>
                <PhoneRow phones={MOBELWAGEN_FORMATS} brand="Möbelwagen Tax Return Sale" />
              </div>
            </div>
            <Skills items={["Advertising", "Campaign toolkits", "Multi-format artwork"]} />
          </Block>
        </Section>

        <Section>
          <Block bold label="VOXI by Vodafone · Pride campaign" href="/work/voxi-pride">
            {voxi && (
              <p className="type-label mb-4 text-ink-muted">
                <span className="text-ink">Illustration</span> ·{" "}
                {voxi.deliverables}
              </p>
            )}
            <div className="space-y-3 md:space-y-5">
              <StillRow
                stills={voxiStills.slice(0, 1)}
                sizes="(max-width: 768px) 100vw, 100vw"
              />
              <StillRow
                stills={voxiStills.slice(1)}
                sizes="(max-width: 768px) 60vw, 30vw"
              />
            </div>
            {voxi?.brief[0] && <Blurb>{voxi.brief[0]}</Blurb>}
          </Block>
        </Section>

        <Section>
          <Block bold label="Wagamama · Pride windows" href="/work/wagamama-pride">
            {wagamama && (
              <p className="type-label mb-4 text-ink-muted">
                <span className="text-ink">Illustration</span> ·{" "}
                {wagamama.deliverables}
              </p>
            )}
            <div className="space-y-3 md:space-y-5">
              <StillRow
                stills={wagamamaStills.slice(0, 2)}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <StillRow
                stills={wagamamaStills.slice(2)}
                sizes="(max-width: 768px) 60vw, 33vw"
              />
            </div>
            <Blurb>
              One Pride window design for Wagamama&apos;s UK restaurants in
              2022, resized for each site&apos;s own windows, from a corner
              display at Marble Arch to a multi-window front at Old Street. In
              2023 the Brighton restaurant got its own window, which is now a
              permanent feature.
            </Blurb>
          </Block>
        </Section>

        <Section>
          <Block bold label="More">
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
              {more.map(({ project, image, position, video, label, hover: hoverOverride, hoverPosition, hoverVideo }) => {
                const card = image ?? project.cardImage ?? project.hero;
                // The same hover preview as the /work cards: the project's
                // curated hover image, else its next picture, never the one
                // already showing. No preview on the clip cards, where a
                // still would cover the motion.
                const hover = video || hoverVideo
                  ? undefined
                  : (hoverOverride ??
                    [project.cardHoverImage, project.heroPair, ...project.gallery].find(
                      (candidate) => candidate?.src && candidate.src !== card.src,
                    ));
                return (
                  <Link
                    key={project.slug}
                    href={`/work/${project.slug}`}
                    className="group block"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden rounded-frame bg-placeholder">
                      {video && card.src ? (
                        <ProjectVideo
                          video={{ src: video, alt: card.alt, poster: card.src }}
                          ratio="4/5"
                          radius=""
                          className="h-full"
                        />
                      ) : (
                        card.src && (
                          <Image
                            src={card.src}
                            alt={card.alt}
                            fill
                            sizes="(max-width: 768px) 50vw, 33vw"
                            className="object-cover transition-transform duration-300 ease-drift group-hover:scale-[1.02]"
                            style={{ objectPosition: position }}
                          />
                        )
                      )}
                      {hoverVideo && (
                        // The clip sits under the still at opacity 0 and
                        // fades in on hover; display:none until the device
                        // can hover, so a phone never loads it.
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:hover)]:block"
                        >
                          <ProjectVideo
                            video={{
                              src: hoverVideo.src,
                              alt: hoverVideo.alt,
                              poster: hoverVideo.poster,
                            }}
                            ratio="4/5"
                            radius=""
                            className="h-full"
                          />
                        </div>
                      )}
                      {hover?.src && (
                        // display:none until the device can hover, so touch
                        // screens never fetch it (same as /work's cards).
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:hover)]:block"
                        >
                          <HoverImage
                            src={hover.src}
                            sizes="(max-width: 768px) 50vw, 33vw"
                            position={hoverPosition}
                          />
                        </div>
                      )}
                    </div>
                    <p className="type-label mt-3 text-ink underline underline-offset-4">
                      {label ?? `${project.client} · ${project.cardTitle ?? project.title}`}
                    </p>
                  </Link>
                );
              })}
            </div>
          </Block>
          <a
            href="https://joshmckenna.com"
            className="type-label inline-block rounded-full bg-brand px-8 py-4 text-ink"
          >
            Full portfolio
          </a>
        </Section>

        <p className="type-label mt-16 border-t border-ink pt-8 text-ink-muted">
          Josh McKenna ·{" "}
          <a href={`mailto:${siteConfig.email}`} className="underline">
            {siteConfig.email}
          </a>
        </p>
      </main>
    </ProjectLightboxProvider>
  );
}
