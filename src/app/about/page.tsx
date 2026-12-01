import type { Metadata } from "next";
import {
  Button,
  CTABand,
  Container,
  CredentialStrip,
  Eyebrow,
  MaskReveal,
  PageHero,
  ParallaxMedia,
  Reveal,
  RevealText,
  ScopeGrid,
  Section,
} from "@/components/ui";
import { CREDENTIALS } from "@/lib/site";

const description =
  "Happy Cleaning Service is a locally owned Los Angeles cleaning company with more than 20 years of experience, serving homes, offices, healthcare and institutional facilities, and post-construction projects.";

export const metadata: Metadata = {
  title: "About Us",
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: "About Happy Cleaning Service", description, url: "/about" },
};

const TIMELINE = [
  {
    title: "The foundation",
    body: "Happy Cleaning Service began with residential clients who valued a reliable, friendly clean in their homes.",
  },
  {
    title: "Growing into commercial work",
    body: "Over time, our experience with shared spaces and attention to detail led to work with offices and businesses.",
  },
  {
    title: "Where we are today",
    body: "We serve homeowners, property managers, businesses, and specialized facilities, with the same care at every scale.",
  },
];

const VALUES = [
  { title: "Reliability", body: "We show up as scheduled, and we communicate early when plans change." },
  { title: "Care", body: "We treat every home and workplace with the respect we would want for our own." },
  { title: "Attention to detail", body: "We look beyond the obvious surfaces to the details people notice first." },
  { title: "Professionalism", body: "Clear communication, respectful conduct, and accountability for the work we agree to do." },
];

const APPROACH = [
  { title: "Listen", body: "We start by understanding your space, your schedule, and what consistency looks like for the people who use it." },
  { title: "Plan", body: "We put the scope, frequency, and communication in writing so expectations are clear from day one." },
  { title: "Deliver", body: "Our team carries out the agreed scope with care, and we stay in touch as your needs evolve." },
];

export default function AboutPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="About Us"
        title="Two Decades of Care. One Dependable Standard."
        emphasis={["Dependable"]}
        lead="Happy Cleaning Service is a locally owned business in Los Angeles. We started by caring for homes, and over more than 20 years we have grown into offices, healthcare and institutional facilities, and post-construction projects, while keeping the attention to detail our reputation was built on."
        image="/images/client/client-09.jpg"
        imageAlt="Bright white kitchen with stainless appliances and wood-look flooring"
        imagePosition="center 40%"
        caption="Locally owned · Los Angeles, California"
      >
        <Button href="/request-a-quote">Request a Quote</Button>
        <Button href="/#services" variant="outline">
          Explore Our Services
        </Button>
      </PageHero>

      <Section id="story" labelledBy="story-title" className="pt-28">
        <Container className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Our Story</Eyebrow>
            </Reveal>
            <RevealText
              id="story-title"
              as="h2"
              text="A Foundation in Homes. A Future in Facilities."
              emphasis={["Facilities"]}
              className="mt-6 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
            />
          </div>
          <div className="space-y-12 lg:col-span-6 lg:col-start-7">
            {TIMELINE.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.1} className="grid grid-cols-[auto_1fr] gap-6 border-l-2 border-brand/40 pl-8">
                <span className="font-serif text-lg italic text-brand-deep">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">{item.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-brand">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="sand" id="values" labelledBy="values-title">
        <Container>
          <Reveal>
            <Eyebrow>Our Values</Eyebrow>
          </Reveal>
          <RevealText
            id="values-title"
            as="h2"
            text="Values We Clean To."
            emphasis={["Clean"]}
            className="mt-6 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
          />
          <div className="mt-16">
            <ScopeGrid items={VALUES} columns="sm:grid-cols-2 xl:grid-cols-4" />
          </div>
        </Container>
      </Section>

      <Section tone="white" id="team" labelledBy="team-title">
        <Container className="grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
          <MaskReveal className="relative aspect-[4/5] overflow-hidden rounded-2xl lg:col-span-5">
            <ParallaxMedia
              src="/images/stock/cleaning-kitchen-team.jpg"
              alt="Professional cleaner caring for a modern kitchen"
              sizes="(min-width: 1024px) 40vw, 100vw"
              position="center"
              strength={24}
              className="absolute inset-0 h-full w-full"
            />
            <div className="glass-light absolute bottom-4 left-4 right-4 rounded-xl p-4 text-xs leading-relaxed text-espresso">
              [PLACEHOLDER] Representative image. Replace with a Happy Cleaning Service team photo once approved.
            </div>
          </MaskReveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <Eyebrow>Our Team</Eyebrow>
            </Reveal>
            <RevealText
              id="team-title"
              as="h2"
              text="Trained, Insured, and Background-Checked Professionals."
              emphasis={["Professionals"]}
              className="mt-6 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
            />
            <Reveal delay={0.15}>
              <p className="mt-7 text-lg leading-relaxed text-slate-brand">
                Our cleaning professionals are trained for the work they do and background-checked. Our services are insured, and every team member is supported by clear expectations from our office.
              </p>
            </Reveal>
            <Reveal delay={0.2} className="mt-8 rounded-xl border border-dashed border-brand/60 bg-brand-tint px-6 py-5 text-sm font-medium text-brand-deep">
              [PLACEHOLDER: Team bios and photos, added with each team member&apos;s approval]
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="cream" id="approach" labelledBy="approach-title">
        <Container className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Our Approach to Service</Eyebrow>
            </Reveal>
            <RevealText
              id="approach-title"
              as="h2"
              text="Listen, Plan, and Deliver With Consistency."
              emphasis={["Consistency"]}
              className="mt-6 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ScopeGrid items={APPROACH} columns="md:grid-cols-1" />
          </div>
        </Container>
      </Section>

      <Section tone="sand" labelledBy="trust-title">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <Eyebrow>Trust & Credibility</Eyebrow>
            </Reveal>
            <RevealText
              id="trust-title"
              as="h2"
              text="Commitments Stated Clearly, in Writing."
              emphasis={["Writing"]}
              className="mt-6 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
            />
            <Reveal delay={0.15}>
              <p className="mt-7 text-lg leading-relaxed text-slate-brand">
                Insurance and background-check details are shared during your assessment, so you can review them before you commit.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="lg:col-span-6 lg:self-end">
            <CredentialStrip items={CREDENTIALS} />
          </Reveal>
        </Container>
      </Section>

      <CTABand
        eyebrow="Let's Connect"
        title="Let's Talk About Your Space."
        emphasis={["Space"]}
        body="Whether you manage a facility or care for a home, we'd be glad to understand what you need and recommend the right next step."
        primary={{ label: "Request a Quote", href: "/request-a-quote" }}
        secondary={{ label: "Contact Our Team", href: "/contact" }}
      />
    </main>
  );
}
