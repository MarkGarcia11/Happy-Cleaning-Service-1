import type { Metadata } from "next";
import {
  Button,
  CTABand,
  Container,
  Eyebrow,
  JsonLd,
  MaskReveal,
  PageHero,
  ParallaxMedia,
  Reveal,
  RevealText,
  Section,
} from "@/components/ui";
import { cn } from "@/lib/utils";
import { serviceJsonLd } from "@/lib/site";

const description =
  "Post-construction cleaning across Greater Los Angeles: construction dust removal, surface and glass cleaning, floor care, and final presentation for handover.";

export const metadata: Metadata = {
  title: "Post-Construction Cleaning",
  description,
  alternates: { canonical: "/post-construction-cleaning" },
  openGraph: { title: "Post-Construction Cleaning | Happy Cleaning Service", description, url: "/post-construction-cleaning" },
};

const STAGES = [
  {
    title: "Construction dust removal",
    body: "Fine dust settles into every surface after drywall, sanding, and finish work. We remove it from ceilings, vents, sills, fixtures, and floors before detail work begins.",
    bullets: ["High dusting of ceilings, vents, and light fixtures", "Wipe-down of sills, ledges, and cabinetry", "Vacuuming of dust from floor edges and voids"],
    image: "/images/stock/post-construction-room.jpg",
    alt: "Newly finished room with wood flooring and recessed ceiling lights",
  },
  {
    title: "Surface cleaning",
    body: "Cabinet fronts, countertops, tile, and appliance exteriors are cleaned to remove paint splatter, adhesive residue, and construction film.",
    bullets: ["Cabinet and countertop cleaning", "Tile and grout surface cleaning", "Appliance interior and exterior cleaning"],
    image: "/images/stock/post-construction-kitchen.jpg",
    alt: "Newly finished kitchen with white cabinetry and wood floors",
  },
  {
    title: "Window & glass cleaning",
    body: "Interior glass and accessible exterior glass are cleaned to remove paint, adhesive, and fingerprints, so windows and doors read clearly again.",
    bullets: ["Interior glass and window frames", "Doors, partitions, and mirrors", "Exterior glass where it can be safely accessed"],
    image: "/images/stock/window-cleaners.jpg",
    alt: "Two cleaners working on the glass exterior of a modern building",
  },
  {
    title: "Floor cleaning",
    body: "Floors are cleaned to remove grout haze, dust, and debris, then prepared for the final walk-through. Methods are selected for your flooring type.",
    bullets: ["Vacuuming and damp mopping", "Debris removal from edges and thresholds", "Hard-surface and carpet care by floor type"],
    image: "/images/stock/lobby-art.jpg",
    alt: "Spacious lobby with a polished floor and large windows",
  },
  {
    title: "Final presentation preparation",
    body: "A last detailed pass prepares the property for inspection, handover, and first impressions. We focus on the spaces people see first.",
    bullets: ["Restroom and fixture detailing", "Final dusting and surface touch-up", "Walk-through readiness check"],
    image: "/images/stock/school-hallway.jpg",
    alt: "Spacious school hallway with reflective floors and open doors",
  },
];

function StageBlock({
  index,
  title,
  body,
  bullets,
  image,
  alt,
}: {
  index: number;
  title: string;
  body: string;
  bullets: string[];
  image: string;
  alt: string;
}) {
  const reverse = index % 2 === 1;
  return (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
      <MaskReveal className={cn("relative aspect-[4/3] overflow-hidden rounded-2xl lg:aspect-[5/4] lg:col-span-6", reverse ? "lg:col-start-7 lg:row-start-1" : "lg:col-start-1 lg:row-start-1")}>
        <ParallaxMedia src={image} alt={alt} sizes="(min-width: 1024px) 45vw, 100vw" strength={24} position="center" className="absolute inset-0 h-full w-full" />
      </MaskReveal>
      <Reveal delay={0.1} className={cn("lg:col-span-5 lg:row-start-1", reverse ? "lg:col-start-1" : "lg:col-start-8")}>
        <span className="font-serif text-xl italic text-brand-deep">{String(index + 1).padStart(2, "0")}</span>
        <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{title}</h3>
        <p className="mt-5 text-lg leading-relaxed text-slate-brand">{body}</p>
        <ul className="mt-7 space-y-3 text-[15px] text-ink">
          {bullets.map((bullet) => (
            <li key={bullet} className="flex gap-3">
              <span aria-hidden className="mt-2.5 h-px w-5 shrink-0 bg-brand" />
              {bullet}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}

export default function PostConstructionPage() {
  return (
    <main id="main">
      <JsonLd
        data={serviceJsonLd(
          "Post-Construction Cleaning",
          "Construction dust removal, surface and glass cleaning, floor care, and final presentation for newly completed properties.",
          "/post-construction-cleaning",
        )}
      />

      <PageHero
        eyebrow="Post-Construction Cleaning"
        title="A Clean, Ready Finish for Every Handover."
        emphasis={["Handover"]}
        lead="After construction, the final clean is one of the most important steps. We remove the dust, residue, and film that remain once the trades finish, so a newly completed property is ready for its first tenants, guests, or staff."
        image="/images/stock/post-construction-apartment.jpg"
        imageAlt="Newly completed apartment interior with clean wood flooring and large windows"
        imagePosition="center 60%"
        caption="New construction · Renovations · Handover preparation"
      >
        <Button href="/request-a-quote?type=commercial">Request a Project Quote</Button>
        <Button href="/contact" variant="outline">
          Discuss Your Project
        </Button>
      </PageHero>

      <Section id="stages" labelledBy="stages-title" className="pt-28">
        <Container>
          <Reveal>
            <Eyebrow>Our Post-Construction Scope</Eyebrow>
          </Reveal>
          <RevealText
            id="stages-title"
            as="h2"
            text="Five Stages From Dust to Final Presentation."
            emphasis={["Presentation"]}
            className="mt-6 max-w-3xl font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
          />
          <div className="mt-24 space-y-28 lg:space-y-36">
            {STAGES.map((stage, i) => (
              <StageBlock key={stage.title} index={i} {...stage} />
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="sand" id="project-inquiry" labelledBy="project-title">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <Reveal>
              <Eyebrow>Project Inquiry</Eyebrow>
            </Reveal>
            <RevealText
              id="project-title"
              as="h2"
              text="Tell Us About Your Project."
              emphasis={["Project"]}
              className="mt-6 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
            />
            <Reveal delay={0.15}>
              <p className="mt-7 text-lg leading-relaxed text-slate-brand">
                The more we know about your project, the more accurately we can scope it. These are the details we will ask for when you request a quote.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="lg:col-span-5 lg:col-start-8">
            <div className="glass-light rounded-2xl p-8">
              <ul className="space-y-4 text-[15px] text-ink">
                {[
                  "Property address and property type",
                  "Square footage and number of floors",
                  "Current construction stage and expected handover date",
                  "Access, parking, and scheduling constraints",
                  "Specific areas, finishes, or fixtures that need special care",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden className="mt-2.5 h-px w-5 shrink-0 bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button href="/request-a-quote?type=commercial">Request a Project Quote</Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      <CTABand
        eyebrow="Project Handover"
        title="Hand Over a Space Ready to Welcome People."
        emphasis={["Welcome"]}
        body="Share your project timeline and scope. We'll plan a final clean that matches your handover date."
        primary={{ label: "Request a Project Quote", href: "/request-a-quote?type=commercial" }}
        secondary={{ label: "Contact Our Team", href: "/contact" }}
      />
    </main>
  );
}
