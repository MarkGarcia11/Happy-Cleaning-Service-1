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
  "Non-clinical environmental cleaning for clinics, medical offices, and healthcare facilities across Greater Los Angeles. Scopes are planned with facility management, with clear limitations and qualifications.";

export const metadata: Metadata = {
  title: "Medical & Healthcare Cleaning",
  description,
  alternates: { canonical: "/medical-cleaning" },
  openGraph: { title: "Medical & Healthcare Cleaning | Happy Cleaning Service", description, url: "/medical-cleaning" },
};

const SCOPE = [
  { title: "Waiting & reception areas", body: "Seating, check-in surfaces, high-touch points, floors, and entry glass, cleaned on the agreed schedule." },
  { title: "Administrative offices", body: "Desks, shared equipment exteriors, floors, and trash removal in non-clinical administrative spaces." },
  { title: "Corridors & common areas", body: "Floors, handrails, door hardware, and touch-height surfaces, as specified in your written scope." },
  { title: "Restrooms & break rooms", body: "Fixtures, mirrors, and surfaces cleaned and sanitized, with trash removed and areas left orderly." },
  { title: "Floors & entryways", body: "Vacuuming, mopping, and entry-mat care selected for each floor type in your facility." },
  { title: "Non-clinical waste", body: "Routine trash removal from non-clinical areas. Medical or biohazardous waste is not handled by our team." },
];

const PROCEDURES = [
  { title: "Facility review", body: "We identify the areas in scope, the surfaces involved, traffic levels, and any restricted zones." },
  { title: "Written procedures", body: "Methods, frequencies, and areas are documented so your team knows exactly what to expect." },
  { title: "Product review", body: "Cleaning products are reviewed against your facility's requirements before they are used in your space." },
  { title: "Ongoing communication", body: "We stay in touch with your designated contact about schedule, access, and anything that needs attention." },
];

const REQUIREMENTS = [
  "Infection-prevention protocols and any facility policies you provide",
  "Approved product lists, or restrictions on products and methods",
  "Access, badging, and after-hours entry rules",
  "Staffing, background-check, and training requirements you specify",
  "Waste handling and storage rules for non-clinical trash",
];

export default function MedicalCleaningPage() {
  return (
    <main id="main">
      <JsonLd
        data={serviceJsonLd(
          "Medical & Healthcare Cleaning",
          "Non-clinical environmental cleaning for clinics, medical offices, and healthcare facilities.",
          "/medical-cleaning",
        )}
      />

      <PageHero
        eyebrow="Medical & Healthcare Cleaning"
        title="Healthcare Environment Cleaning, Scoped Carefully."
        emphasis={["Carefully"]}
        lead="Clinics, medical offices, and healthcare facilities need cleaning that respects the environment, the people in it, and the procedures that govern it. We plan each scope with facility management, so expectations are clear before service begins."
        image="/images/stock/medical-corridor.jpg"
        imageAlt="Bright white hospital corridor with reflective floors and wayfinding"
        caption="Clinics · Medical offices · Healthcare administration"
      >
        <Button href="/request-a-quote?type=commercial">Discuss Your Facility Requirements</Button>
        <Button href="/contact" variant="outline">
          Contact Our Team
        </Button>
      </PageHero>

      <Section id="environment" labelledBy="environment-title" className="pt-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <Eyebrow>Healthcare Environment Cleaning</Eyebrow>
            </Reveal>
            <RevealText
              id="environment-title"
              as="h2"
              text="Cleaning That Supports a Calm, Orderly Facility."
              emphasis={["Orderly"]}
              className="mt-6 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
            />
          </div>
          <Reveal delay={0.2} className="lg:col-span-5 lg:col-start-8 lg:self-end">
            <p className="text-lg leading-relaxed text-slate-brand">
              Patients, families, and staff notice the environment before anything else. Our healthcare scope focuses on non-clinical areas and routinely touched surfaces, with work planned around your hours, access rules, and the way your team uses each room.
            </p>
          </Reveal>
        </Container>
      </Section>

      <Section tone="white" id="scope" labelledBy="scope-title">
        <Container>
          <Reveal>
            <Eyebrow>Cleaning Scope</Eyebrow>
          </Reveal>
          <RevealText
            id="scope-title"
            as="h2"
            text="What We Clean, Area by Area."
            emphasis={["Area"]}
            className="mt-6 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
          />
          <div className="mt-16">
            <ScopeGrid items={SCOPE} />
          </div>
        </Container>
      </Section>

      <Section tone="sand" id="procedures" labelledBy="procedures-title">
        <Container className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Professional Procedures</Eyebrow>
            </Reveal>
            <RevealText
              id="procedures-title"
              as="h2"
              text="Procedures Agreed With Your Team Before Service Begins."
              emphasis={["Before"]}
              className="mt-6 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
            />
            <Reveal delay={0.15}>
              <p className="mt-7 text-lg leading-relaxed text-slate-brand">
                We work from written procedures agreed with your facility management. Cleaning products and methods are reviewed against your requirements before they are used in your building.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ProcessSteps steps={PROCEDURES} />
          </div>
        </Container>
      </Section>

      <Section tone="cream" id="requirements" labelledBy="requirements-title">
        <Container className="grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
          <MaskReveal className="relative aspect-[4/5] overflow-hidden rounded-2xl lg:col-span-6">
            <ParallaxMedia
              src="/images/stock/clinic-hallway.jpg"
              alt="Bright clinic hallway with reflective floors and clean white walls"
              sizes="(min-width: 1024px) 45vw, 100vw"
              position="center"
              strength={28}
              className="absolute inset-0 h-full w-full"
            />
          </MaskReveal>
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal>
              <Eyebrow>Facility-Specific Requirements</Eyebrow>
            </Reveal>
            <RevealText
              id="requirements-title"
              as="h2"
              text="Every Facility Has Its Own Requirements."
              emphasis={["Own"]}
              className="mt-6 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
            />
            <Reveal delay={0.15}>
              <p className="mt-6 text-lg leading-relaxed text-slate-brand">
                We review your requirements before we propose a plan. Please share the policies that govern your facility.
              </p>
            </Reveal>
            <ul className="mt-8 space-y-4">
              {REQUIREMENTS.map((item) => (
                <li key={item} className="flex gap-4 text-[15px] leading-relaxed text-ink">
                  <span aria-hidden className="mt-2.5 h-px w-5 shrink-0 bg-brand" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section tone="white" id="qualifications" labelledBy="qualifications-title">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Scope Limitations & Qualifications</Eyebrow>
            </Reveal>
            <RevealText
              id="qualifications-title"
              as="h2"
              text="What We Do Not Provide, Stated Plainly."
              emphasis={["Plainly"]}
              className="mt-6 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
            />
          </div>
          <Reveal delay={0.15} className="rounded-2xl border border-espresso/12 bg-cream p-8 sm:p-10 lg:col-span-6 lg:col-start-7">
            <p className="text-[15px] leading-relaxed text-slate-brand">
              Happy Cleaning Service provides general and non-clinical cleaning. We do not provide clinical services, medical waste removal, sterilization, or disinfection that requires specialized credentials.
            </p>
            <p className="mt-5 text-[15px] leading-relaxed text-slate-brand">
              Healthcare-specific training records, certifications, and product approvals are listed here only after they have been verified.
            </p>
            <p className="mt-8 rounded-xl border border-dashed border-brand/60 bg-brand-tint px-5 py-4 text-sm font-medium text-brand-deep">
              [PLACEHOLDER: Add verified healthcare credentials, training records, and product documentation here after verification.]
            </p>
          </Reveal>
        </Container>
      </Section>

      <CTABand
        eyebrow="Healthcare Inquiries"
        title="Let's Scope Your Facility Carefully."
        emphasis={["Carefully"]}
        body="Share your facility type, square footage, and access rules. We'll review what we can support and what needs further verification before we propose a plan."
        primary={{ label: "Discuss Your Facility Requirements", href: "/request-a-quote?type=commercial" }}
        secondary={{ label: "Contact Our Team", href: "/contact" }}
      />
    </main>
  );
}
