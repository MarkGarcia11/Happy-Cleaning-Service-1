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
  ProcessSteps,
  Reveal,
  RevealText,
  ScopeGrid,
  Section,
} from "@/components/ui";
import { serviceJsonLd } from "@/lib/site";

const description =
  "Dependable cleaning for government offices, administrative buildings, and institutional facilities. Scopes are discussed formally, with insurance and qualification details provided once verified.";

export const metadata: Metadata = {
  title: "Government & Institutional Cleaning",
  description,
  alternates: { canonical: "/government-institutional-cleaning" },
  openGraph: { title: "Government & Institutional Cleaning | Happy Cleaning Service", description, url: "/government-institutional-cleaning" },
};

const REQUIREMENTS = [
  { title: "Access & security", body: "Background-checked staff, site sign-in, and access rules agreed with facility management." },
  { title: "Schedules & occupancy", body: "Service windows planned to minimize disruption to occupants and public hours." },
  { title: "Written scope", body: "Documentation describing areas, tasks, and frequencies for your review before service begins." },
  { title: "Communication", body: "A designated contact for questions, scope changes, and service concerns." },
  { title: "Supplies & equipment", body: "Supply and equipment responsibilities defined clearly in the written scope." },
  { title: "Adjustments", body: "Scope and frequency adjusted as your facility's needs change over time." },
];

const SCOPING = [
  { title: "Scoping conversation", body: "We review your facility type, goals, and any policies that govern cleaning and access." },
  { title: "Site assessment", body: "We walk the facility to confirm square footage, surfaces, and traffic patterns." },
  { title: "Proposal & agreement", body: "You receive a written proposal. Service begins once the terms are agreed in writing." },
];

const SPACES = [
  "Administrative and public-facing offices",
  "Lobbies, corridors, and waiting areas",
  "Restrooms, break rooms, and staff kitchens",
  "Shared meeting and training rooms",
];

export default function GovernmentInstitutionalPage() {
  return (
    <main id="main">
      <JsonLd
        data={serviceJsonLd(
          "Government & Institutional Cleaning",
          "Cleaning for government offices, administrative buildings, and institutional facilities.",
          "/government-institutional-cleaning",
        )}
      />

      <PageHero
        eyebrow="Government & Institutional Cleaning"
        title="Dependable Cleaning for Public & Institutional Buildings."
        emphasis={["Institutional"]}
        lead="Civic offices, administrative buildings, and institutional facilities depend on clear scopes, reliable staff, and accountable communication. We welcome procurement conversations and build each scope around the facility's requirements."
        image="/images/stock/capitol-corridor.jpg"
        imageAlt="Ornate, symmetrical public building corridor with arched ceilings"
        imagePosition="center 40%"
        caption="Civic offices · Administrative buildings · Institutional facilities"
      >
        <Button href="/request-a-quote?type=commercial">Start a Procurement Inquiry</Button>
        <Button href="/contact" variant="outline">
          Contact Our Team
        </Button>
      </PageHero>

      <Section id="environments" labelledBy="environments-title" className="pt-28">
        <Container className="grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
          <MaskReveal className="relative aspect-[4/5] overflow-hidden rounded-2xl lg:col-span-5">
            <ParallaxMedia
              src="/images/stock/institution-corridor.jpg"
              alt="Long institutional corridor with arched ceilings and polished marble floors"
              sizes="(min-width: 1024px) 40vw, 100vw"
              position="center"
              strength={26}
              className="absolute inset-0 h-full w-full"
            />
          </MaskReveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <Eyebrow>Institutional Environments</Eyebrow>
            </Reveal>
            <RevealText
              id="environments-title"
              as="h2"
              text="Built for Public Spaces That Serve Many People."
              emphasis={["Many"]}
              className="mt-6 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
            />
            <Reveal delay={0.15}>
              <p className="mt-7 text-lg leading-relaxed text-slate-brand">
                Institutional buildings see steady traffic from staff, visitors, and the public. Our approach emphasizes consistent presentation, safe floors, clean restrooms, and attention to shared surfaces that get used all day.
              </p>
            </Reveal>
            <ul className="mt-8 space-y-4">
              {SPACES.map((item) => (
                <li key={item} className="flex gap-4 text-[15px] text-ink">
                  <span aria-hidden className="mt-2.5 h-px w-5 shrink-0 bg-brand" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section tone="sand" id="requirements" labelledBy="requirements-title">
        <Container>
          <Reveal>
            <Eyebrow>Facility Cleaning Requirements</Eyebrow>
          </Reveal>
          <RevealText
            id="requirements-title"
            as="h2"
            text="Requirements We Plan Around, From Access to Accountability."
            emphasis={["Accountability"]}
            className="mt-6 max-w-3xl font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
          />
          <div className="mt-16">
            <ScopeGrid items={REQUIREMENTS} />
          </div>
        </Container>
      </Section>

      <Section tone="cream" id="discussions" labelledBy="discussions-title">
        <Container className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Customized Service Discussions</Eyebrow>
            </Reveal>
            <RevealText
              id="discussions-title"
              as="h2"
              text="A Structured Path From First Conversation to Agreement."
              emphasis={["Agreement"]}
              className="mt-6 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ProcessSteps steps={SCOPING} />
          </div>
        </Container>
      </Section>

      <Section tone="white" id="qualifications" labelledBy="qualifications-title">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Insurance & Qualifications</Eyebrow>
            </Reveal>
            <RevealText
              id="qualifications-title"
              as="h2"
              text="Insurance and Qualifications, Shared Once Verified."
              emphasis={["Verified"]}
              className="mt-6 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
            />
            <Reveal delay={0.15}>
              <p className="mt-7 text-lg leading-relaxed text-slate-brand">
                Our services are insured. Certificates of insurance, vendor registrations, and references are provided on request, and only after they have been verified for your review.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="grid gap-4 lg:col-span-6 lg:col-start-7">
            {[
              "[PLACEHOLDER: Certificate of insurance, added once verified]",
              "[PLACEHOLDER: Vendor and supplier registrations, added once verified]",
              "[PLACEHOLDER: Past-performance references, added with client approval]",
            ].map((item) => (
              <p key={item} className="rounded-xl border border-dashed border-brand/60 bg-brand-tint px-6 py-5 text-sm font-medium text-brand-deep">
                {item}
              </p>
            ))}
          </Reveal>
        </Container>
      </Section>

      <CTABand
        eyebrow="Procurement Inquiries"
        title="Start a Conversation About Your Facility."
        emphasis={["Conversation"]}
        body="Share your facility type, location, and scope requirements. We'll respond with the information needed to evaluate a proposal."
        primary={{ label: "Start a Procurement Inquiry", href: "/request-a-quote?type=commercial" }}
        secondary={{ label: "Contact Our Team", href: "/contact" }}
      />
    </main>
  );
}
