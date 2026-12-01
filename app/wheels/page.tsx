import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { HoverImage } from "@/components/work/hover-image";

import {
  MOBELWAGEN_FORMATS,
  NOMAD_FORMATS,
  PhoneRow,
} from "@/components/carwow/ad-phones";
import { LbTile } from "@/components/koto/lightbox-tile";
import {
  Block,
  Row,
  Section,
  StillRow,
  StillTile,
} from "@/components/koto/page-parts";
import { HeroStackLightbox } from "@/components/work/hero-stack-lightbox";
import { ProjectLightboxProvider } from "@/components/work/project-lightbox-context";
import { ProjectVideo } from "@/components/work/project-video";
import { createLightbox, img } from "@/lib/koto-lightbox";
import { getProject, type ProjectImage } from "@/lib/projects";
import { siteConfig } from "@/lib/site";

/**
 * Private page for the Hot Wheels graphics team (Mattel), a vendor pitch
 * rather than a job application. Unlisted, noindex + nofollow (page metadata
 * and an X-Robots-Tag header in next.config.ts), not in the sitemap. A static
 * site has no auth, so this is "unlisted", not "secret".
 *
 * A clone of /lego (same projects, same building blocks), with the
 * application-specific parts changed: its own CV and cover letter in
 * public/wheels/ (the /lego ones can't be shared from here: the CV's header
 * names joshmckenna.com/lego and the letter is addressed to LEGO), and no
 * "open to relocation". The intro also differs: it talks cars first and
 * points at the 911 Dakar where /lego's names LA Pride, the way the two
 * audiences read.
 *
 * Order: the 505 Touring launch leads (the Dakar was first, as on /lego,
 * until it was swapped), then the 911 Dakar as the 1980 Paris–Dakar Iltis
 * (three wide renders in one row), then the LA Pride campaign, then
 * the personal liveries (the Team Yamato Honda Super-N and the 2CV special
 * editions), then the Piper-Heidsieck tin as the packaging piece, then
 * Bombay Sapphire and the Gipsy Hill COOLADA can, so the page also covers
 * product graphics. The BMW Z1
 * and Hello Twingo live in More rather than as full sections.
 * The static-ad "Graphic design" section (from the Carwow page) closes the
 * projects, just above More. The social video and the Honda Super N clip
 * were cut (weakest fit / same car as Team Yamato).
 * Everything on it is on the public site except the Gipsy Hill photos
 * (public/work/gipsy-hill-coolada, used only here); the building blocks are
 * the ones the Koto page uses.
 */
export const metadata: Metadata = {
  title: "Josh McKenna — for Hot Wheels",
  description: "Selected work by Josh McKenna.",
  robots: { index: false, follow: false, nocache: true },
  // Own link preview (see opengraph-image.tsx next to this file); without
  // these the site's generic title and description would sit under it.
  openGraph: {
    title: "Josh McKenna — for Hot Wheels",
    description: "Selected work by Josh McKenna.",
  },
  twitter: {
    title: "Josh McKenna — for Hot Wheels",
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

/** The final Blender renders of the 911 Dakar, front and rear, with the
 *  livery drawing applied as a UV map. Josh's 4:5 exports, used only here. */
const DAKAR_RENDERS = [
  img("porsche-911-dakar-iltis", "10-render-sand-blue-front", "4/5", "Blender render of the 911 Dakar in the sand and blue livery, front three-quarter"),
  img("porsche-911-dakar-iltis", "11-render-sand-blue-rear", "4/5", "Blender render of the 911 Dakar in the sand and blue livery, rear three-quarter"),
];

/** Gipsy Hill's COOLADA can: the photos Josh posted, cropped to 4/5. */
const GIPSY_HILL = [
  img("gipsy-hill-coolada", "01-coolada-pineapple", "4/5", "The COOLADA can beside a pineapple and a Piña Colada"),
  img("gipsy-hill-coolada", "02-coolada-sky", "4/5", "The COOLADA can against a blue sky"),
  img("gipsy-hill-coolada", "03-coolada-cans", "4/5", "Two COOLADA cans against a blue sky"),
];

/** Three special editions on the new 2CV, homages to the old ones. Source
 *  renders are 16:9; padded top and bottom with the same grained blue so
 *  the 4/5 tiles crop nothing off the car. */
const TWO_CV_SPECIALS = [
  img("citroen-2cv-concept", "07-2cv-bic-green", "4/5", "New Citroën 2CV in a blue and yellow Bic special edition"),
  img("citroen-2cv-concept", "08-2cv-spot-stripe-v3", "4/5", "New Citroën 2CV in an orange and white Spot special edition with a striped roof"),
  img("citroen-2cv-concept", "09-2cv-cocorico-green", "4/5", "New Citroën 2CV in a blue, white and red Cocorico special edition"),
];

const Z1_COLOURS = [
  img("figma-bmw-z1", "04-z1-red-4x5", "4/5", "The Z1 in red"),
  img("figma-bmw-z1", "06-z1-blue-4x5", "4/5", "The Z1 in blue"),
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

/** The CV and cover letter buttons: the contact form's HOWDY pill, the same
 *  recipe as the Work filter chips (components/contact/enquiry-form.tsx):
 *  ink outline at rest, brand outline on hover, filled brand on press. */
const DOC_PILL =
  "font-grotesque inline-block rounded-full border border-ink px-4 py-[9.5px] text-[11px] leading-none font-semibold uppercase tracking-[0.02em] text-ink-muted text-trim-caps transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-105 hover:border-brand hover:text-brand active:border-brand active:bg-brand active:text-canvas";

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
    slug: "voxi-pride",
    image: {
      src: "/work/voxi-pride/07-phone.webp",
      ratio: "1/1",
      alt: "The Voxi Pride phone case",
    },
  },
  { slug: "kiehls-trevor-project" },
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
    slug: "wagamama-pride",
    // The corner window with its decals, at Marble Arch: the photo runs
    // curved around the building's corner. 3/2 source, centred in the 4/5
    // crop so the middle figure and "Proud beyond Pride" stay in.
    image: {
      src: "/work/wagamama-pride/04-marble-arch.webp",
      ratio: "3/2",
      alt: "The Pride window wrapped around the corner of Wagamama Marble Arch",
    },
    position: "50% center",
    // The finished window at Wagamama Brighton on hover, per Josh (the
    // photo, not the flat artwork). 100% keeps the black strip down the
    // photo's left edge out of the 4/5 crop.
    hover: {
      src: "/work/wagamama-pride/06-window-install.webp",
      ratio: "1/1",
      alt: "The finished window, installed at Wagamama Brighton",
    },
    hoverPosition: "100% center",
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
    slug: "ford-bronco",
    label: "Ford · Bronco",
  },
  {
    slug: "figma-bmw-z1",
    label: "BMW · Z1",
    image: Z1_COLOURS[0],
    hover: Z1_COLOURS[1],
  },
  {
    slug: "hello-twingo",
    label: "Renault · Hello Twingo",
  },
  {
    slug: "beefbar-posters",
    label: "Beefbar · Monte Carlo",
    // The Monte Carlo Lambo from the home page, as its silent card clip.
    video: "/work/beefbar-posters/15-monte-carlo-lambo-card.mp4",
    image: {
      src: "/work/beefbar-posters/15-monte-carlo-lambo-poster.webp",
      ratio: "4/5",
      alt: "The Monte Carlo poster animated, a Lamborghini Miura outside the Casino",
    },
  },
];

export default async function WheelsPage() {
  const dakar = getProject("porsche-911-dakar-iltis");
  const nomad = getProject("nomad-wheels-505-livery");
  const yamato = getProject("team-yamato-super-n");
  const laPrideProject = getProject("la-pride");
  const piper = getProject("piper-heidsieck");
  const bombay = getProject("bombay-sapphire");

  const { lightbox, stills } = createLightbox();

  // Registered in visual order, so the lightbox arrows follow the page: the
  // 505 first, then the Dakar. Swap these calls with the sections.
  // The Dakar section as two rows of three, in reading order: the two
  // illustrations and the reference photo, then the two Blender renders and
  // the flat livery drawing they were mapped from.
  const dakarImages = dakar
    ? [dakar.hero, dakar.heroPair, dakar.heroUnder, ...DAKAR_RENDERS, dakar.heroThird]
    : [];
  const nomadStills = await stills(FIVE_OH_FIVE);
  const dakarStills = await stills(dakarImages);
  const laPrideStills = await stills(LA_PRIDE);
  const yamatoStack =
    yamato?.heroUnder && yamato.heroPair
      ? ([yamato.hero, yamato.heroUnder, yamato.heroPair] as const)
      : undefined;
  const yamatoStills = yamatoStack ? await stills([...yamatoStack]) : [];
  const twoCvSpecialStills = await stills(TWO_CV_SPECIALS);
  const piperStills = await stills(PIPER);
  const bombayStills = await stills(BOMBAY_BOTTLES);
  const gipsyStills = await stills(GIPSY_HILL);

  const more = MORE.flatMap((item) => {
    const project = getProject(item.slug);
    return project ? [{ ...item, project }] : [];
  });

  return (
    <ProjectLightboxProvider images={lightbox}>
      <main className="mx-auto max-w-frame px-6 pb-32 pt-8 md:px-gutter">
        <h1 className="type-label text-ink-muted">Josh McKenna · For Hot Wheels</h1>
        {/* Two columns from xl, so the longer intro uses the width instead of
            sitting in a 60ch strip on the left (about 50 characters a line
            each); one column of the usual measure below that. The second
            column starts at "I was creative lead" (a forced break), so a
            sentence never runs across the gap between the columns. */}
        <p className="type-lede mt-6 max-w-[60ch] text-ink xl:max-w-none xl:columns-2 xl:gap-x-8">
          My obsession with cars and visual culture goes back as far as I can
          remember. I studied Automotive Design briefly at Coventry and then
          Illustration at Falmouth, and I&apos;ve been freelance since 2014 for
          clients including Apple, Instagram, Google and Levi&apos;s. Since
          2024 I&apos;ve been the graphic designer at Allied Wheel Components,
          the aftermarket wheel company behind Nomad, Raceline and Möbelwagen.{" "}
          <span className="xl:block xl:break-before-column">
            I&apos;m into rally cars, vintage 4x4s and overland builds, and I
            collect model cars. The 911 Dakar below is my take on the VW Iltis
            that won the 1980 Paris-Dakar. Recreating famous liveries at 1:64,
            and inventing ones that don&apos;t exist yet, is the most fun I can
            think of.
          </span>
        </p>

        {/* The CV's own facts, for a reviewer who stops here: where, how
            long, and the tools, then the two documents. All of it is lifted
            from the CV; change it there first. */}
        <div className="mt-8 grid gap-6 xl:grid-cols-2 xl:gap-x-8">
          <dl className="grid grid-cols-[6.5rem_1fr] items-baseline gap-x-4 gap-y-3 text-ink">
            <dt className="type-label">Based</dt>
            <dd className="type-lede">London</dd>
            <dt className="type-label">Experience</dt>
            <dd className="type-lede">12 years&apos; professional experience</dd>
            <dt className="type-label">Skills</dt>
            <dd className="type-lede">
              Vehicle livery and graphics, visual identity, illustration,
              packaging, production-ready files
            </dd>
            <dt className="type-label">Tools</dt>
            <dd className="type-lede">
              Illustrator, Photoshop, InDesign (Adobe Certified Expert), Figma,
              Cavalry, Procreate
            </dd>
          </dl>
          {/* The two documents, as the contact form's HOWDY button. */}
          <div className="flex flex-wrap items-start gap-3">
            <a
              href="/wheels/josh-mckenna-cv.pdf"
              target="_blank"
              rel="noopener"
              aria-label="CV (PDF, opens in a new tab)"
              className={DOC_PILL}
            >
              CV
            </a>
            <a
              href="/wheels/josh-mckenna-cover-letter.pdf"
              target="_blank"
              rel="noopener"
              aria-label="Cover letter (PDF, opens in a new tab)"
              className={DOC_PILL}
            >
              Cover letter
            </a>
          </div>
        </div>

        <Section first>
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

        {dakar && dakarStills.length === 6 && (
          <Section>
            <Block
              bold
              label="Porsche 911 Dakar · Personal"
              href="/work/porsche-911-dakar-iltis"
            >
              <p className="type-label mb-4 text-ink-muted">
                <span className="text-ink">Illustration · Vehicle livery · 3D</span> · 2 Illustrations · 2 Renders · 1 Livery Layout
              </p>
              {/* Two rows of three equal columns. Top: the two illustrations
                  and the Volkswagen reference photo, all 16/9 (the photo is
                  cropped from 3/2; the lightbox opens it whole). Bottom: the
                  two renders and the flat livery drawing, all 4/5 (the
                  drawing is contained, on no background, so it shows as
                  Josh's transparent file with none of it cut). */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:gap-5">
                {dakarStills.map((still, i) => (
                  <div key={still.src}>
                    <LbTile
                      index={still.lb}
                      label={still.alt}
                      className={`relative block w-full overflow-hidden rounded-frame ${i === 5 ? "" : "bg-placeholder"} ${i < 3 ? "aspect-video" : "aspect-[4/5]"}`}
                    >
                      <Image
                        src={still.src}
                        alt={still.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        quality={90}
                        className={i === 5 ? "object-contain" : "object-cover"}
                      />
                    </LbTile>
                    {i === 2 && (
                      <p className="type-label mt-3 text-ink-muted">{still.alt}</p>
                    )}
                  </div>
                ))}
              </div>
              <Blurb>
                {`${dakar.brief[0]} I illustrated the idea first, then drew the livery flat as a technical drawing, mapped it onto the 3D model as a UV map and rendered it in Blender.`}
              </Blurb>
              <Skills items={["Art direction", "Livery design", "Vehicle graphics", "Livery layout drawing", "UV mapping", "Blender", "Illustration"]} />
            </Block>
          </Section>
        )}

        <Section>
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
              graphics, screens, wristbands and merch. The hard part was keeping
              it consistent from a stage header down to a cap badge.
            </Blurb>
            <Skills
              items={[
                "Art direction",
                "Visual identity",
                "Custom typography",
                "Wayfinding",
                "Stage and vehicle graphics",
                "Merchandise",
                "Consistency across applications",
              ]}
            />
          </Block>
        </Section>

        <Section>
          <Block bold
            label="Team Yamato · Personal"
            href="/work/team-yamato-super-n"
          >
            {yamato && (
              <p className="type-label mb-4 text-ink-muted">
                <span className="text-ink">Illustration · Graphic design</span> · {yamato.deliverables}
              </p>
            )}
            {yamatoStack && yamatoStills[0] && (
              <HeroStackLightbox
                images={[yamatoStack[0], yamatoStack[1], yamatoStack[2]]}
                indexOffset={yamatoStills[0].lb}
              />
            )}
            {yamato?.brief[0] && (
              <Blurb>
                {yamato.brief[0]}
              </Blurb>
            )}
            <Skills items={["Art direction", "Livery design", "Vehicle graphics", "Decal placement sheet", "Illustration"]} />
          </Block>
        </Section>

        <Section>
          <Block bold
            label="Citroën 2CV · Special editions"
            href="/work/citroen-2cv-concept"
          >
            <p className="type-label mb-4 text-ink-muted">
              <span className="text-ink">Graphic design</span> · Vehicle livery
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:gap-5">
              {twoCvSpecialStills.map((still) => (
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
              I&apos;m looking forward to seeing what special editions we get
              with the new 2CV. Here are some of my favourites from the old
              ones, reworked to the new body: Saxo Bic, 2CV Spot and the 2CV
              Cocorico.
            </Blurb>
            <Skills items={["Art direction", "Livery design", "Vehicle graphics", "Illustration"]} />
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
