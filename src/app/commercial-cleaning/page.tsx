import type { Metadata } from "next";
import {
  Button,
  CTABand,
  Container,
  CredentialStrip,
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
import { CREDENTIALS, serviceJsonLd } from "@/lib/site";

const description =
  "Scheduled commercial cleaning for offices, corporate campuses, common areas, and commercial properties across Greater Los Angeles. Customized programs, clear communication, and trained professionals.";

export const metadata: Metadata = {
  title: "Commercial Cleaning for Offices & Facilities",
  description,
  alternates: { canonical: "/commercial-cleaning" },
  openGraph: { title: "Commercial Cleaning for Offices & Facilities | Happy Cleaning Service", description, url: "/commercial-cleaning" },
};

const OFFICE_SCOPE = [
  { title: "Workstations & desks", body: "Dusting and wiping of work surfaces, keyboards, phones, and shared equipment, following the scope agreed with you." },
  { title: "Conference & meeting rooms", body: "Tables, chairs, glass, and floors prepared for the next meeting, with attention to the details visitors notice first." },
  { title: "Glass & interior partitions", body: "Spot-cleaning of glass doors, partitions, and window sills so the space reads clearly and feels open." },
  { title: "Break rooms & kitchens", body: "Sinks, countertops, microwaves, and exterior appliances cleaned and sanitized, with trash removed." },
  { title: "Restrooms", body: "Fixtures, mirrors, and high-touch surfaces cleaned and sanitized, with supply restocking handled as agreed in your program." },
  { title: "Floors", body: "Vacuuming and mopping of hard and soft floors, with spot cleaning between scheduled visits." },
];

const COMMON_AREAS = [
  { title: "Lobbies & reception", body: "Entry floors, seating, reception surfaces, and entrance glass kept consistent for arriving visitors." },
  { title: "Corridors & stairwells", body: "Floors, handrails, door hardware, and touch-height surfaces on a schedule that matches traffic." },
  { title: "Elevators & entrances", body: "Interior panels, buttons, thresholds, and entry mats cleaned as part of your recurring program." },
  { title: "Shared kitchens & lounges", body: "Shared appliances, counters, and tables cleaned so communal spaces stay ready for use." },
  { title: "Restrooms & washrooms", body: "Routine cleaning and sanitizing of fixtures and surfaces in common washrooms." },
  { title: "Trash & recycling areas", body: "Trash removal and tidy-up of common collection points, handled as defined in your scope." },
];

const SCHEDULES = [
  { title: "Nightly service", body: "After-hours cleaning for offices and facilities that need each day to start clean." },
  { title: "Weekly or multi-weekly", body: "Recurring visits for offices with steady traffic and predictable routines." },
  { title: "Daily or on-site presence", body: "Scheduled service for high-traffic facilities. Staffing levels are confirmed during your assessment." },
  { title: "Project-based", body: "One-time service for move-ins, office relocations, and post-construction handover." },
];

const PROGRAM_ITEMS = [
  { title: "Scope of work", body: "A written list of areas, tasks, and standards tailored to your facility rather than a generic package." },
  { title: "Frequency & timing", body: "Visit days and hours set around your operations, with adjustments as your needs change." },
  { title: "Access & security", body: "Building access, key or badge handling, and after-hours procedures agreed with your management team." },
  { title: "Communication & changes", body: "A clear point of contact for questions, scope changes, and service concerns." },
];

const PROCESS = [
  { title: "Discovery conversation", body: "We learn about your facility, goals, current challenges, and what consistency looks like for your team." },
  { title: "Facility walk-through", body: "We assess square footage, surfaces, traffic patterns, access, and any areas that need special handling." },
  { title: "Written proposal", body: "You receive a scope, schedule, and pricing structure to review. Nothing begins until you approve it." },
  { title: "Scheduled service & ongoing review", body: "Service begins on the agreed schedule, and we review the program with you as your needs change." },
];

export default function CommercialCleaningPage() {
  return (
    <main id="main">
      <JsonLd
        data={serviceJsonLd(
          "Commercial Cleaning",
          "Scheduled commercial cleaning for offices, corporate campuses, common areas, and commercial properties.",
          "/commercial-cleaning",
        )}
      />

      <PageHero
        eyebrow="Commercial Cleaning"
        title="Commercial Cleaning Built Around Your Facility."
        emphasis={["Facility"]}
        lead="Offices, corporate campuses, and commercial properties need more than an occasional clean. We design recurring programs around how your people, visitors, and operations move through the building, then hold the standard steady week after week."
        image="/images/stock/office-corridor.jpg"
        imageAlt="Bright modern office corridor with glass doors and patterned carpet"
        imagePosition="center 60%"
        caption="Offices · Corporate campuses · Commercial property"
      >
        <Button href="/request-a-quote?type=commercial">Request a Commercial Quote</Button>
        <Button href="/request-a-quote?type=commercial" variant="outline">
          Schedule a Cleaning Assessment
        </Button>
      </PageHero>

      <Section id="office" labelledBy="office-title" className="pt-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal>
                <Eyebrow>Office & Corporate Environments</Eyebrow>
              </Reveal>
              <RevealText
                id="office-title"
                as="h2"
                text="Clean Workplaces That Support Focus and Presentation."
                emphasis={["Focus"]}
                className="mt-6 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
              />
            </div>
            <Reveal delay={0.2} className="lg:col-span-5 lg:col-start-8 lg:self-end">
              <p className="text-lg leading-relaxed text-slate-brand">
                A workplace has to look right for clients and feel right for the people who spend their days there. Our office scope covers everyday surfaces, shared rooms, and the details that shape a professional impression.
              </p>
            </Reveal>
          </div>
          <div className="mt-20">
            <ScopeGrid items={OFFICE_SCOPE} />
          </div>
        </Container>
      </Section>

      <Section tone="sand" id="property" labelledBy="property-title">
        <Container className="grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <Reveal>
              <Eyebrow>Commercial Property Cleaning</Eyebrow>
            </Reveal>
            <RevealText
              id="property-title"
              as="h2"
              text="Consistent Care for Buildings With Many Stakeholders."
              emphasis={["Stakeholders"]}
              className="mt-6 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
            />
            <Reveal delay={0.15}>
              <p className="mt-7 text-lg leading-relaxed text-slate-brand">
                Property managers and building owners need a partner who can serve shared spaces, multi-tenant floors, and public areas on one consistent standard. We coordinate with building management on access, timing, and the areas each tenant or owner is responsible for.
              </p>
            </Reveal>
            <ul className="mt-8 space-y-3 text-[15px] text-ink">
              {["Multi-floor and multi-tenant scheduling", "Coordination with building management and tenant access rules", "Clear communication whenever scope or schedule changes"].map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden className="mt-2.5 h-px w-5 shrink-0 bg-brand" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <MaskReveal className="relative aspect-[4/5] overflow-hidden rounded-2xl lg:col-span-5 lg:col-start-8">
            <ParallaxMedia
              src="/images/stock/office-interior.jpg"
              alt="Open modern office interior with contemporary furniture and natural light"
              sizes="(min-width: 1024px) 40vw, 100vw"
              position="center"
              strength={30}
              className="absolute inset-0 h-full w-full"
            />
          </MaskReveal>
        </Container>
      </Section>

      <Section id="common-areas" labelledBy="common-title">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <Eyebrow>Common-Area Maintenance</Eyebrow>
              </Reveal>
              <RevealText
                id="common-title"
                as="h2"
                text="Common Areas That Make a First Impression, Every Day."
                emphasis={["First"]}
                className="mt-6 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
              />
            </div>
          </div>
          <MaskReveal className="relative mt-14 aspect-[16/9] overflow-hidden rounded-2xl sm:aspect-[21/9]">
            <ParallaxMedia
              src="/images/stock/lobby-art.jpg"
              alt="Spacious lobby with an art installation and large windows"
              sizes="100vw"
              position="center 40%"
              strength={28}
              className="absolute inset-0 h-full w-full"
            />
          </MaskReveal>
          <div className="mt-16">
            <ScopeGrid items={COMMON_AREAS} columns="md:grid-cols-2 xl:grid-cols-3" />
          </div>
        </Container>
      </Section>

      <Section tone="white" id="schedules" labelledBy="schedule-title">
        <Container>
          <Reveal>
            <Eyebrow>Cleaning Schedules</Eyebrow>
          </Reveal>
          <RevealText
            id="schedule-title"
            as="h2"
            text="Cleaning Schedules That Fit Your Operations."
            emphasis={["Operations"]}
            className="mt-6 max-w-3xl font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
          />
          <div className="mt-16">
            <ScopeGrid items={SCHEDULES} columns="md:grid-cols-2 xl:grid-cols-4" />
          </div>
          <Reveal delay={0.2}>
            <p className="mt-14 max-w-2xl text-sm leading-relaxed text-slate-brand">
              Schedules are set during your assessment and can be adjusted as your needs change. Frequency and staffing levels are always confirmed in writing before service begins.
            </p>
          </Reveal>
        </Container>
      </Section>

      <Section tone="cream" id="programs" labelledBy="programs-title">
        <Container className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Customized Cleaning Programs</Eyebrow>
            </Reveal>
            <RevealText
              id="programs-title"
              as="h2"
              text="Written for Your Facility, Not a Generic Package."
              emphasis={["Written"]}
              className="mt-6 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
            />
            <Reveal delay={0.15}>
              <p className="mt-7 text-lg leading-relaxed text-slate-brand">
                Every commercial program starts with your facility. Your written scope describes what gets cleaned, how often, when we access the building, and who to contact when something changes.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ScopeGrid items={PROGRAM_ITEMS} columns="sm:grid-cols-2" />
          </div>
        </Container>
      </Section>

      <Section tone="white" id="process" labelledBy="process-title">
        <Container className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Our Service Process</Eyebrow>
            </Reveal>
            <RevealText
              id="process-title"
              as="h2"
              text="From First Call to Scheduled Service."
              emphasis={["Scheduled"]}
              className="mt-6 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ProcessSteps steps={PROCESS} />
          </div>
        </Container>
      </Section>

      <Section tone="sand" id="credibility" labelledBy="credibility-title">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <Eyebrow>Credibility Indicators</Eyebrow>
            </Reveal>
            <RevealText
              id="credibility-title"
              as="h2"
              text="Credibility You Can Verify Before You Commit."
              emphasis={["Verify"]}
              className="mt-6 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
            />
            <Reveal delay={0.15}>
              <p className="mt-7 text-lg leading-relaxed text-slate-brand">
                Happy Cleaning Service has more than 20 years of experience serving Los Angeles. Our professionals are trained and background-checked, and our services are insured. Documentation is shared during your assessment.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="lg:col-span-6 lg:self-end">
            <CredentialStrip items={CREDENTIALS} />
          </Reveal>
        </Container>
      </Section>

      <CTABand
        eyebrow="Commercial Inquiries"
        title="Tell Us About Your Facility."
        emphasis={["Facility"]}
        body="Share your building type, the spaces you need cleaned, and your preferred schedule. We'll follow up to plan a cleaning assessment."
        primary={{ label: "Discuss Your Facility Requirements", href: "/request-a-quote?type=commercial" }}
        secondary={{ label: "Contact Our Team", href: "/contact" }}
      />
    </main>
  );
}
