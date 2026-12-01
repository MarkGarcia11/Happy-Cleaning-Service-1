import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Button, CTABand, Container, Eyebrow, PageHero, Reveal, RevealText, Section } from "@/components/ui";
import { SERVICE_AREAS } from "@/lib/site";

const description =
  "Happy Cleaning Service serves Los Angeles, the San Fernando Valley, Glendale, Burbank, Orange County, and Riverside. Confirm availability for your address before you schedule.";

export const metadata: Metadata = {
  title: "Service Areas",
  description,
  alternates: { canonical: "/service-areas" },
  openGraph: { title: "Service Areas | Happy Cleaning Service", description, url: "/service-areas" },
};

export default function ServiceAreasPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Service Areas"
        title="Locally Owned, Serving Communities Across Greater Los Angeles."
        emphasis={["Communities"]}
        lead="We are based in Los Angeles and serve the communities listed below. Not sure whether your address is covered? Send us your location, and we'll confirm availability before you schedule."
        image="/images/stock/lobby-art.jpg"
        imageAlt="Bright lobby with a large artwork and modern seating"
        caption="Confirm your address when you request a quote"
      >
        <Button href="/request-a-quote">Request a Quote</Button>
        <Button href="/contact" variant="outline">
          Contact Our Team
        </Button>
      </PageHero>

      <Section className="pt-24">
        <Container>
          <Reveal>
            <Eyebrow>Communities We Serve</Eyebrow>
          </Reveal>
          <RevealText
            as="h2"
            text="Find Your Community, Then Request Service."
            emphasis={["Community"]}
            className="mt-6 max-w-3xl font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
          />

          <ul className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {SERVICE_AREAS.map((area, i) => (
              <li key={area.id} className="h-full">
                <Reveal delay={i * 0.05} className="h-full">
                  <div id={area.id} className="scroll-mt-32 flex h-full flex-col rounded-2xl border border-espresso/10 bg-white p-8 shadow-[0_24px_50px_-40px_rgba(55,28,2,0.5)]">
                    <span className="grid size-11 place-items-center rounded-xl bg-brand-soft text-brand-deep">
                      <MapPin className="size-5" aria-hidden />
                    </span>
                    <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-ink">{area.name}</h3>
                    <p className="mt-3 flex-1 text-[15px] leading-relaxed text-slate-brand">{area.summary}</p>
                    <Link
                      href="/request-a-quote"
                      className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-espresso underline decoration-brand decoration-2 underline-offset-8 hover:text-brand-deep"
                    >
                      Request service in {area.name}
                      <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" aria-hidden />
                    </Link>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <div className="mt-14 rounded-2xl border border-dashed border-brand/60 bg-brand-tint px-6 py-5 text-sm font-medium leading-relaxed text-brand-deep">
            [PLACEHOLDER: Coverage confirmation. Happy Cleaning Service to confirm each community, including Orange County and Riverside, before publication.]
          </div>
        </Container>
      </Section>

      <CTABand
        eyebrow="Service Coverage"
        title="Not Sure Whether We Cover Your Address?"
        emphasis={["Cover"]}
        body="Tell us where your home or facility is located. We'll confirm availability and talk through your needs."
        primary={{ label: "Request a Quote", href: "/request-a-quote" }}
        secondary={{ label: "Contact Our Team", href: "/contact" }}
      />
    </main>
  );
}
