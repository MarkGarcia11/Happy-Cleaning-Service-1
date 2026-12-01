"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, BadgeCheck, Check, HeartHandshake, MapPin, ShieldCheck, SlidersHorizontal, Sparkles, Users } from "lucide-react";
import { SERVICE_AREAS } from "@/lib/site";
import {
  Button,
  CTABand,
  Container,
  EASE,
  Eyebrow,
  MaskReveal,
  ParallaxMedia,
  ProcessSteps,
  Reveal,
  RevealText,
  Section,
  cn,
} from "@/components/ui";

/* ------------------------------ Why us ----------------------------------- */

const POINTS = [
  {
    icon: ShieldCheck,
    title: "More than 20 years of experience",
    body: "Two decades of residential and commercial work shape how we plan, staff, and supervise every program.",
  },
  {
    icon: Users,
    title: "Trained, background-checked professionals",
    body: "Our cleaners are trained and background-checked, so you know who is caring for your home or facility.",
  },
  {
    icon: BadgeCheck,
    title: "Insured cleaning services",
    body: "Our services are insured. Insurance details are shared with you during your cleaning assessment.",
  },
  {
    icon: SlidersHorizontal,
    title: "Customized requirements",
    body: "Every program is built around your schedule, traffic, surfaces, and any site-specific requirements.",
  },
  {
    icon: Sparkles,
    title: "Attention to detail",
    body: "We work to the standard you can see, including the high-touch surfaces and corners that are easy to miss.",
  },
  {
    icon: HeartHandshake,
    title: "Customer satisfaction commitment",
    body: "If something is not right, tell us. We will work with you to make it right and adjust the plan.",
  },
];

export function WhyUs() {
  return (
    <Section tone="espresso" labelledBy="why-title">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_0%_0%,rgba(244,124,54,0.22),transparent_70%),radial-gradient(40%_50%_at_100%_100%,rgba(188,141,19,0.16),transparent_70%)]" />
      <div aria-hidden className="grain absolute inset-0 -z-10 opacity-[0.06]" />
      <Container className="grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <Reveal>
            <Eyebrow light>Why Happy Cleaning Service</Eyebrow>
          </Reveal>
          <RevealText
            id="why-title"
            as="h2"
            text="Professional Care. Consistent Standards. Peace of Mind."
            emphasis={["Care", "Standards", "Mind"]}
            emphasisClassName="text-brand"
            className="mt-6 font-display text-[clamp(2.2rem,4.2vw,3.7rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-cream"
          />
          <Reveal delay={0.2}>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-cream/75">
              Dependable cleaning is built on experience, people you can trust, and clear commitments. These are the foundations we bring to every home and facility we serve.
            </p>
          </Reveal>
          <Reveal delay={0.3} className="mt-10">
            <Button href="/request-a-quote?type=commercial" variant="light">
              Schedule a Cleaning Assessment
            </Button>
          </Reveal>
        </div>

        <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-7">
          {POINTS.map(({ icon: Icon, title, body }, i) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.9, delay: (i % 2) * 0.12, ease: EASE }}
              className="border-t border-white/15 pt-7"
            >
              <span className="grid size-11 place-items-center rounded-xl border border-white/15 bg-white/5 text-brand">
                <Icon className="size-5" strokeWidth={1.8} aria-hidden />
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-cream">{title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-cream/70">{body}</p>
            </motion.li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

/* ------------------------------ Process ---------------------------------- */

const PROCESS = [
  {
    title: "Understand Your Needs",
    body: "We start with a conversation about your space, your goals, and how the building or home is used day to day.",
  },
  {
    title: "Assess Your Space",
    body: "We review the facility or home, including surfaces, access, traffic, and any areas that need special handling.",
  },
  {
    title: "Develop a Customized Cleaning Plan",
    body: "You receive a written scope with tasks, frequencies, and communication points written for your environment.",
  },
  {
    title: "Schedule Your Service",
    body: "We agree on timing, access, and a start date that fits your operations or your household.",
  },
  {
    title: "Deliver Professional Cleaning",
    body: "Our trained team carries out the agreed scope with attention to the details that matter most to you.",
  },
  {
    title: "Maintain Consistent Quality",
    body: "We stay in touch, review the service with you, and adjust the plan as your needs change over time.",
  },
];

export function ProcessSection() {
  return (
    <Section tone="cream" labelledBy="process-title">
      <Container className="grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <MaskReveal className="relative aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-[5/4] lg:aspect-[4/5]">
            <ParallaxMedia
              src="/images/stock/window-cleaners.jpg"
              alt="Two professional cleaners working on the glass exterior of a modern building"
              sizes="(min-width: 1024px) 40vw, 100vw"
              position="center 30%"
              strength={30}
              className="absolute inset-0 h-full w-full"
            />
          </MaskReveal>
          <Reveal delay={0.2} className="glass-light mt-6 rounded-2xl p-6 lg:absolute lg:-right-10 lg:bottom-16 lg:mt-0 lg:max-w-[280px]">
            <p className="font-display text-lg font-semibold leading-snug text-ink">
              A clear path from first call to steady, dependable results.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <Eyebrow>The Happy Cleaning Process</Eyebrow>
          </Reveal>
          <RevealText
            id="process-title"
            as="h2"
            text="Six Steps From First Conversation to Lasting Consistency."
            emphasis={["Consistency"]}
            className="mt-6 font-display text-[clamp(2.2rem,4vw,3.6rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
          />
          <div className="mt-14">
            <ProcessSteps steps={PROCESS} />
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------ Commercial spotlight --------------------- */

const COMMERCIAL_POINTS = [
  "Dependable scheduling aligned with your operating hours",
  "Clear, professional communication about scope and schedule",
  "Customized requirements for your facility type and traffic",
  "Consistent presentation across shared and public spaces",
];

export function CommercialSpotlight() {
  return (
    <Section tone="sand" labelledBy="commercial-title">
      <Container className="grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="relative lg:col-span-7">
          <MaskReveal className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[16/11]">
            <ParallaxMedia
              src="/images/stock/boardroom.jpg"
              alt="Modern boardroom with glass walls and a long conference table"
              sizes="(min-width: 1024px) 58vw, 100vw"
              position="center"
              strength={30}
              className="absolute inset-0 h-full w-full"
            />
          </MaskReveal>
          <Reveal delay={0.25} className="glass-light absolute -bottom-8 right-4 max-w-[290px] rounded-2xl p-5 sm:right-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-deep">Commercial standard</p>
            <p className="mt-2 font-display text-lg font-semibold leading-snug text-ink">
              Consistent presentation for every shared space your people and visitors use.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <Reveal>
            <Eyebrow>Commercial Spotlight</Eyebrow>
          </Reveal>
          <RevealText
            id="commercial-title"
            as="h2"
            text="Your Facility Deserves a Cleaning Partner You Can Depend On."
            emphasis={["Depend"]}
            className="mt-6 font-display text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
          />
          <Reveal delay={0.15}>
            <p className="mt-7 text-lg leading-relaxed text-slate-brand">
              Dependable cleaning is more than a spotless lobby on Monday morning. It means knowing who is coming, when they arrive, how issues are communicated, and that the facility looks the way your people and visitors expect every day.
            </p>
          </Reveal>
          <ul className="mt-8 space-y-4">
            {COMMERCIAL_POINTS.map((point) => (
              <li key={point} className="flex gap-4 text-[15px] leading-relaxed text-ink">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand text-white">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <Reveal delay={0.3} className="mt-10 flex flex-wrap items-center gap-6">
            <Button href="/request-a-quote?type=commercial">Discuss Your Facility Requirements</Button>
            <Link href="/commercial-cleaning" className="text-sm font-semibold text-espresso underline decoration-brand decoration-2 underline-offset-8 hover:text-brand-deep">
              Explore commercial services
            </Link>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------ Gallery ---------------------------------- */

const CATEGORIES = ["All", "Commercial", "Residential", "Medical", "Post-Construction", "Hospitality"] as const;
type Category = (typeof CATEGORIES)[number];

const GALLERY: {
  src: string;
  alt: string;
  caption: string;
  category: Exclude<Category, "All">;
  source: "client" | "representative";
  ratio: string;
}[] = [
  { src: "/images/client/client-08.jpg", alt: "Shared meeting space with a white table, black task chairs, and a wall planner", caption: "Shared meeting space", category: "Commercial", source: "client", ratio: "aspect-[4/5]" },
  { src: "/images/client/client-07.jpg", alt: "Private office room with carpet tile flooring, upholstered guest chairs, and a filing cabinet", caption: "Private office", category: "Commercial", source: "client", ratio: "aspect-[4/3]" },
  { src: "/images/client/client-01.jpg", alt: "Modern kitchen with a granite island, bar stools, and pendant lighting", caption: "Kitchen & island", category: "Residential", source: "client", ratio: "aspect-[4/5]" },
  { src: "/images/client/client-11.jpg", alt: "Primary bathroom with marble-look tile and a glass shower enclosure", caption: "Bathroom & glass shower", category: "Residential", source: "client", ratio: "aspect-[4/5]" },
  { src: "/images/client/client-09.jpg", alt: "White shaker kitchen with stainless appliances and wood-look flooring", caption: "Residential kitchen", category: "Residential", source: "client", ratio: "aspect-square" },
  { src: "/images/client/client-05.jpg", alt: "Bright bedroom with a made bed, folded towels, and built-in shelving", caption: "Guest bedroom turnover", category: "Hospitality", source: "client", ratio: "aspect-[4/5]" },
  { src: "/images/stock/clinic-hallway.jpg", alt: "Bright clinic hallway with reflective floors", caption: "Clinic corridor", category: "Medical", source: "representative", ratio: "aspect-[4/5]" },
  { src: "/images/stock/medical-corridor.jpg", alt: "Clean white hospital corridor with bright overhead lighting", caption: "Healthcare corridor", category: "Medical", source: "representative", ratio: "aspect-[4/3]" },
  { src: "/images/stock/post-construction-room.jpg", alt: "Newly finished room with wood flooring and recessed lighting", caption: "Newly finished room", category: "Post-Construction", source: "representative", ratio: "aspect-[4/5]" },
  { src: "/images/stock/post-construction-kitchen.jpg", alt: "Newly finished kitchen with white cabinetry and wood floors", caption: "Finished kitchen", category: "Post-Construction", source: "representative", ratio: "aspect-square" },
  { src: "/images/stock/bedroom-rattan.jpg", alt: "Boutique hotel-style bedroom with a rattan headboard and soft linens", caption: "Boutique guest room", category: "Hospitality", source: "representative", ratio: "aspect-[4/5]" },
];

export function WorkGallery() {
  const [filter, setFilter] = useState<Category>("All");
  const items = useMemo(() => GALLERY.filter((item) => filter === "All" || item.category === filter), [filter]);

  return (
    <Section tone="cream" id="work" labelledBy="work-title">
      <Container>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow>Our Work</Eyebrow>
            </Reveal>
            <RevealText
              id="work-title"
              as="h2"
              text="Spaces We Clean, Shown Honestly."
              emphasis={["Honestly"]}
              className="mt-6 font-display text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
            />
            <Reveal delay={0.2}>
              <p className="mt-5 text-lg leading-relaxed text-slate-brand">
                Each photo is labeled by its source. Client photos show recent residential and commercial work. Representative images illustrate the environments we serve.
              </p>
            </Reveal>
          </div>
          <div role="group" aria-label="Filter gallery by category" className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const selected = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFilter(category)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ease-soft",
                    selected ? "border-espresso bg-espresso text-cream" : "border-espresso/15 bg-white/70 text-espresso hover:border-brand hover:text-brand-deep",
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3 [column-fill:balance]">
          <AnimatePresence initial={false}>
            {items.map((item) => (
              <motion.figure
                key={item.src}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="group relative mb-5 break-inside-avoid overflow-hidden rounded-2xl bg-sand"
              >
                <div className={cn("relative w-full overflow-hidden", item.ratio)}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1400ms] ease-soft group-hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-xl bg-white/90 px-4 py-3 text-sm backdrop-blur-md">
                  <span className="font-medium text-ink">{item.caption}</span>
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider",
                      item.source === "client" ? "bg-brand text-white" : "bg-espresso/85 text-cream",
                    )}
                  >
                    {item.source === "client" ? "Client project" : "Representative"}
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------ Testimonials ----------------------------- */

export function Testimonials() {
  return (
    <Section tone="white" labelledBy="voices-title">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Reveal>
            <Eyebrow>Client Voices</Eyebrow>
          </Reveal>
          <RevealText
            id="voices-title"
            as="h2"
            text="Feedback From the Clients We Serve."
            emphasis={["Serve"]}
            className="mt-6 font-display text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
          />
          <Reveal delay={0.2}>
            <p className="mt-6 text-lg leading-relaxed text-slate-brand">
              We publish only reviews that clients have approved, with their name, business name where authorized, and platform attribution where available.
            </p>
          </Reveal>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {[0, 1].map((i) => (
            <Reveal key={i} delay={i * 0.1} className="flex min-h-[260px] flex-col justify-between rounded-2xl border border-dashed border-brand/50 bg-brand-tint p-8">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-deep">[Placeholder] Approved review</p>
                <p className="mt-5 font-serif text-2xl italic leading-snug text-ink/70">&ldquo;[Client testimonial pending approval]&rdquo;</p>
              </div>
              <p className="mt-8 text-sm leading-relaxed text-slate-brand">
                [Customer name] · [Business name, if authorized] · [Platform attribution, if available]
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------ Service areas ---------------------------- */

export function ServiceAreasSection() {
  return (
    <Section tone="sand" labelledBy="areas-title">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Reveal>
            <Eyebrow>Service Areas</Eyebrow>
          </Reveal>
          <RevealText
            id="areas-title"
            as="h2"
            text="Locally Owned, Serving the Communities Around Los Angeles."
            emphasis={["Communities"]}
            className="mt-6 font-display text-[clamp(2.2rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
          />
          <Reveal delay={0.2}>
            <p className="mt-6 text-lg leading-relaxed text-slate-brand">
              Explore each area to see the services we provide there, or send us your address and we will confirm availability before you schedule.
            </p>
          </Reveal>
          <Reveal delay={0.3} className="mt-10">
            <Button href="/service-areas" variant="outline">
              View all service areas
            </Button>
          </Reveal>
        </div>
        <ul className="grid gap-px overflow-hidden rounded-2xl bg-espresso/10 sm:grid-cols-2 lg:col-span-7">
          {SERVICE_AREAS.map((area) => (
            <li key={area.id}>
              <Link
                href={`/service-areas#${area.id}`}
                className="group flex h-full items-center justify-between gap-4 bg-cream p-7 transition-colors duration-500 hover:bg-white sm:p-8"
              >
                <span className="flex items-center gap-4">
                  <MapPin className="size-5 text-brand" aria-hidden />
                  <span className="font-display text-xl font-semibold text-ink">{area.name}</span>
                </span>
                <ArrowRight className="size-5 text-espresso/50 transition-all duration-500 group-hover:translate-x-1.5 group-hover:text-brand-deep" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

export function FinalCTA() {
  return (
    <CTABand
      eyebrow="Ready When You Are"
      title="Let's Create a Cleaner, More Welcoming Space."
      emphasis={["Welcoming"]}
      body="Whether you're managing a commercial facility or looking for dependable cleaning for your home, we're ready to understand your needs."
      primary={{ label: "Request a Commercial Quote", href: "/request-a-quote?type=commercial" }}
      secondary={{ label: "Contact Our Team", href: "/contact" }}
    />
  );
}
