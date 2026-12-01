import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CTABand, Container, Eyebrow, PageHero, Reveal, RevealText, Section } from "@/components/ui";
import { cn } from "@/lib/utils";

const description =
  "Specialized cleaning for healthcare, post-construction, and government and institutional facilities. Each program is scoped after a site assessment, so it reflects the environment and its requirements.";

export const metadata: Metadata = {
  title: "Specialized Cleaning",
  description,
  alternates: { canonical: "/specialized-cleaning" },
  openGraph: { title: "Specialized Cleaning | Happy Cleaning Service", description, url: "/specialized-cleaning" },
};

const PANELS = [
  {
    href: "/medical-cleaning",
    title: "Medical & Healthcare Cleaning",
    body: "Scoped environmental cleaning for clinics, medical offices, and healthcare facilities, planned around your requirements and access rules.",
    image: "/images/stock/medical-corridor.jpg",
    alt: "Clean white hospital corridor with reflective floors",
  },
  {
    href: "/post-construction-cleaning",
    title: "Post-Construction Cleaning",
    body: "Dust removal, surface and glass cleaning, floor care, and final presentation for newly completed commercial and residential spaces.",
    image: "/images/stock/post-construction-room.jpg",
    alt: "Newly finished room with wood flooring and recessed ceiling lights",
  },
  {
    href: "/government-institutional-cleaning",
    title: "Government & Institutional Cleaning",
    body: "Consistent, accountable service for public offices, administrative buildings, and institutional facilities, scoped through a formal discussion.",
    image: "/images/stock/institution-corridor.jpg",
    alt: "Long institutional corridor with arched ceilings and marble floors",
  },
];

export default function SpecializedCleaningPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Specialized Cleaning"
        title="Specialized Cleaning for Demanding Environments."
        emphasis={["Demanding"]}
        lead="Some facilities need more than routine service. Our specialized programs are scoped after a site assessment, so each plan reflects the environment, the people who use it, and the standards that apply to it."
        image="/images/stock/industrial-hallway.jpg"
        imageAlt="Bright industrial hallway with a cleaning cart beside an office door"
        caption="Medical · Post-construction · Government & institutional"
      >
        <Link
          href="/request-a-quote?type=commercial"
          className="inline-flex min-h-12 items-center gap-3 rounded-full bg-brand px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_18px_40px_-16px_rgba(244,124,54,0.75)] transition-all duration-500 hover:-translate-y-0.5 hover:bg-brand-deep"
        >
          Request a Commercial Quote
        </Link>
      </PageHero>

      <Section labelledBy="panels-title" className="pt-24">
        <Container>
          <Reveal>
            <Eyebrow>Choose a Specialized Program</Eyebrow>
          </Reveal>
          <RevealText
            id="panels-title"
            as="h2"
            text="Three Programs, Each Built Around Its Environment."
            emphasis={["Environment"]}
            className="mt-6 max-w-3xl font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
          />

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {PANELS.map((panel, i) => (
              <Reveal key={panel.href} delay={i * 0.1} className="h-full">
                <Link href={panel.href} className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_24px_50px_-36px_rgba(55,28,2,0.5)]">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <div className="absolute inset-0 transition-transform duration-[1400ms] ease-soft group-hover:scale-[1.05]">
                      <Image src={panel.image} alt={panel.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">{panel.title}</h3>
                    <p className="mt-3 flex-1 text-[15px] leading-relaxed text-slate-brand">{panel.body}</p>
                    <span className={cn("mt-6 inline-flex items-center gap-2 text-sm font-semibold text-espresso")}>
                      Learn More
                      <ArrowRight className="size-4 text-brand transition-transform duration-500 group-hover:translate-x-1.5" aria-hidden />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <p className="mt-14 max-w-2xl text-sm leading-relaxed text-slate-brand">
              Specialized scopes are confirmed after a site assessment. Certifications, training records, and product approvals are listed only once they have been verified.
            </p>
          </Reveal>
        </Container>
      </Section>

      <CTABand
        eyebrow="Specialized Inquiries"
        title="Tell Us What Your Facility Requires."
        emphasis={["Requires"]}
        body="Share your facility type, location, and the areas that need attention. We'll review the requirements with you and recommend the right next step."
        primary={{ label: "Discuss Your Facility Requirements", href: "/request-a-quote?type=commercial" }}
        secondary={{ label: "Contact Our Team", href: "/contact" }}
      />
    </main>
  );
}
