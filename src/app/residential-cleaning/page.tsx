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
import { cn } from "@/lib/utils";
import { CREDENTIALS, serviceJsonLd } from "@/lib/site";

const description =
  "Warm, thorough residential cleaning in Greater Los Angeles: regular cleaning, deep cleaning, move-in and move-out cleaning, kitchen and bathroom care, and Airbnb and vacation rental turnovers.";

export const metadata: Metadata = {
  title: "Residential Cleaning",
  description,
  alternates: { canonical: "/residential-cleaning" },
  openGraph: { title: "Residential Cleaning | Happy Cleaning Service", description, url: "/residential-cleaning" },
};

const SERVICES = [
  {
    id: "regular",
    title: "Regular Cleaning",
    body: "Routine care that keeps your home comfortable between bigger resets. Visits can be scheduled weekly, every two weeks, or monthly.",
    bullets: [
      "Kitchen: sanitize sinks and counters, empty trash, and clean appliance exteriors",
      "Bathrooms: clean and sanitize sinks, tubs, showers, and mirrors",
      "Bedrooms and living areas: dust, wipe high-touch surfaces, vacuum and mop floors",
    ],
    image: "/images/stock/living-bright.jpg",
    alt: "Bright modern living room with greenery visible through large windows",
  },
  {
    id: "deep",
    title: "Deep Cleaning",
    body: "A thorough, top-to-bottom clean for first-time clients or homes that have not been cleaned in a while. We often recommend it before regular service begins.",
    bullets: [
      "Interior and exterior of oven, microwave, refrigerator, and cabinets",
      "Baseboards, windowsills, and spot-cleaned walls",
      "Ceiling fans and light fixtures dusted and wiped",
    ],
    image: "/images/client/client-11.jpg",
    alt: "Primary bathroom with marble-look tile and a glass shower enclosure",
  },
  {
    id: "move",
    title: "Move-In & Move-Out Cleaning",
    body: "Start in a fresh space, or leave a home ready for its next chapter. Cabinets, appliances, and bathrooms are cleaned to a detailed standard.",
    bullets: [
      "Cabinets and drawers wiped inside and out",
      "Bathroom fixtures and tiles detailed",
      "Floors vacuumed and mopped throughout",
    ],
    image: "/images/stock/minimal-living.jpg",
    alt: "Calm, minimalist living room with natural light and modern decor",
  },
  {
    id: "kitchen-bath",
    title: "Kitchen & Bathroom Cleaning",
    body: "The rooms that need the most attention, cleaned thoroughly and sanitized where it matters most.",
    bullets: [
      "Sinks, countertops, and high-touch surfaces sanitized",
      "Microwave and appliance interiors and exteriors",
      "Showers, tubs, toilets, and mirrors cleaned",
    ],
    image: "/images/client/client-01.jpg",
    alt: "Modern kitchen with a granite island, bar stools, and pendant lighting",
  },
  {
    id: "living",
    title: "Bedroom & Living Area Cleaning",
    body: "Calm, uncluttered rooms where you rest and gather. We focus on dust, floors, and the surfaces you touch every day.",
    bullets: [
      "Dusting of accessible surfaces and décor",
      "Vacuuming and mopping of floors",
      "Trash emptied and high-touch surfaces wiped",
    ],
    image: "/images/stock/bedroom-rattan.jpg",
    alt: "Boutique-style bedroom with a rattan headboard and soft linens",
  },
  {
    id: "airbnb",
    title: "Airbnb & Vacation Rental Cleaning",
    body: "Guest-ready turnovers that protect your reviews and your reputation for care. Each turnover is scoped to your property and your guest standards.",
    bullets: [
      "Fresh linens and towels changed",
      "Kitchen cleaned, dishes put away, and essentials restocked as agreed",
      "Bathroom refilled and sanitized between stays",
    ],
    image: "/images/stock/linen-bed.jpg",
    alt: "Hotel-style bed with fresh white linens and neatly arranged towels",
  },
];

function ServiceBlock({
  index,
  id,
  title,
  body,
  bullets,
  image,
  alt,
}: (typeof SERVICES)[number] & { index: number }) {
  const reverse = index % 2 === 1;
  return (
    <div id={id} className="scroll-mt-32 grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
      <MaskReveal className={cn("relative aspect-[4/3] overflow-hidden rounded-2xl lg:col-span-6 lg:aspect-[5/4]", reverse ? "lg:col-start-7 lg:row-start-1" : "lg:col-start-1 lg:row-start-1")}>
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

const WHY = [
  { title: "Trained professionals", body: "Our cleaners are trained for home care, with a consistent approach to every room." },
  { title: "Background-checked team", body: "Every cleaner is background-checked, so you can feel comfortable welcoming them in." },
  { title: "Insured service", body: "Our services are insured. Details are shared with you during your quote." },
  { title: "Consistent, unhurried care", body: "Clear communication and steady standards from one visit to the next." },
];

const STEPS = [
  { title: "Tell us about your home", body: "Share your home's size, layout, and what matters most to you in the request form." },
  { title: "We confirm the details", body: "We follow up to clarify the service, your preferred schedule, and any access notes." },
  { title: "Your cleaning begins", body: "Your first visit starts with the service you chose, with a plan that stays flexible." },
];

export default function ResidentialCleaningPage() {
  return (
    <main id="main">
      <JsonLd
        data={serviceJsonLd(
          "Residential Cleaning",
          "Regular, deep, move-in and move-out, kitchen and bathroom, and Airbnb cleaning for homes across Greater Los Angeles.",
          "/residential-cleaning",
        )}
      />

      <PageHero
        eyebrow="Residential Cleaning"
        title="A Warm, Thorough Clean for the Home You Love."
        emphasis={["Love"]}
        lead="Whether it's a weekly refresh or a full reset before guests arrive, we clean homes with care, consistency, and respect for your belongings. Our team is trained, insured, and background-checked."
        image="/images/stock/living-bright.jpg"
        imageAlt="Bright modern living room with greenery visible through large windows"
        caption="Regular · Deep · Move-in & move-out · Airbnb"
      >
        <Button href="/request-a-quote?type=residential">Request Residential Cleaning</Button>
        <Button href="#regular" variant="outline" arrow={false}>
          Choose a Service
        </Button>
      </PageHero>

      <Section labelledBy="options-title" className="pt-28">
        <Container>
          <Reveal>
            <Eyebrow>Cleaning Options</Eyebrow>
          </Reveal>
          <RevealText
            id="options-title"
            as="h2"
            text="Cleaning Options for Every Rhythm of Home Life."
            emphasis={["Rhythm"]}
            className="mt-6 max-w-3xl font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
          />
          <div className="mt-24 space-y-28 lg:space-y-36">
            {SERVICES.map((service, i) => (
              <ServiceBlock key={service.id} index={i} {...service} />
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="sand" labelledBy="trust-title">
        <Container className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Why Homeowners Choose Us</Eyebrow>
            </Reveal>
            <RevealText
              id="trust-title"
              as="h2"
              text="Trust, Safety, and Care, in Every Visit."
              emphasis={["Care"]}
              className="mt-6 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ScopeGrid items={WHY} columns="sm:grid-cols-2" />
          </div>
        </Container>
      </Section>

      <Section tone="white" labelledBy="start-title">
        <Container className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>How to Get Started</Eyebrow>
            </Reveal>
            <RevealText
              id="start-title"
              as="h2"
              text="Three Simple Steps to a Fresh Home."
              emphasis={["Fresh"]}
              className="mt-6 font-display text-[clamp(2.1rem,4vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
            />
            <Reveal delay={0.2} className="mt-10">
              <CredentialStrip items={CREDENTIALS.slice(0, 3)} />
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ProcessSteps steps={STEPS} />
          </div>
        </Container>
      </Section>

      <CTABand
        eyebrow="Residential Inquiries"
        title="Let's Make Your Home Feel Effortlessly Fresh."
        emphasis={["Effortlessly"]}
        body="Tell us about your home, your preferred schedule, and what matters most. We'll follow up to talk through the right service for you."
        primary={{ label: "Request Residential Cleaning", href: "/request-a-quote?type=residential" }}
        secondary={{ label: "Contact Our Team", href: "/contact" }}
      />
    </main>
  );
}
