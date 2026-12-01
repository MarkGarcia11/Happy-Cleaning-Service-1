import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { CREDENTIALS, SITE } from "@/lib/site";
import {
  Button,
  Container,
  CredentialStrip,
  Eyebrow,
  LineMask,
  MaskReveal,
  ParallaxMedia,
  Reveal,
  RevealText,
  Section,
} from "@/components/ui";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-espresso text-cream">
      <MaskReveal immediate className="absolute inset-0 -z-10">
        <ParallaxMedia
          src="/images/stock/hero-lobby.jpg"
          alt="Bright glass-walled commercial lobby overlooking green landscaping"
          sizes="100vw"
          priority
          position="center 55%"
          strength={36}
          className="absolute inset-0 h-full w-full"
        />
      </MaskReveal>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(26,13,2,0.84)_0%,rgba(26,13,2,0.52)_48%,rgba(26,13,2,0.14)_100%),linear-gradient(0deg,rgba(26,13,2,0.72)_0%,rgba(26,13,2,0)_50%)]"
      />

      <Container className="relative pb-12 pt-40 sm:pb-16 lg:pb-20">
        <div className="max-w-3xl">
          <Reveal delay={0.5}>
            <Eyebrow light>Over 20 years · Greater Los Angeles</Eyebrow>
          </Reveal>
          <h1
            id="hero-title"
            className="mt-7 font-display text-[clamp(2.6rem,6.2vw,5.9rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-balance"
          >
            <LineMask delay={0.7}>
              A Higher Standard <em className="font-serif font-normal italic text-brand">of Clean.</em>
            </LineMask>
            <LineMask delay={0.85}>
              A More <em className="font-serif font-normal italic text-brand">Reliable</em> Partner
            </LineMask>
            <LineMask delay={1}>for Your Facility.</LineMask>
          </h1>
          <Reveal delay={1.15}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-cream/85 sm:text-xl">
              Professional cleaning solutions designed for commercial, corporate, healthcare, institutional, and residential environments across Greater Los Angeles.
            </p>
          </Reveal>
          <Reveal delay={1.3} className="mt-10 flex flex-wrap gap-4">
            <Button href="/request-a-quote?type=commercial" variant="primary">
              Request a Commercial Quote
            </Button>
            <Button href="#services" variant="glass" arrow={false}>
              Explore Our Services
            </Button>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-[1fr_auto] lg:items-end">
          <Reveal delay={1.5}>
            <CredentialStrip tone="dark" items={CREDENTIALS} />
          </Reveal>
          <Reveal delay={1.8} className="hidden lg:block">
            <a
              href={SITE.phonePrimary.href}
              className="glass group flex items-center gap-4 rounded-2xl px-6 py-4 transition-transform duration-500 ease-soft hover:-translate-y-1"
            >
              <span className="grid size-11 place-items-center rounded-full bg-brand text-white">
                <Phone className="size-5" aria-hidden />
              </span>
              <span>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-cream/70">Speak with our team</span>
                <span className="block font-display text-lg font-semibold">{SITE.phonePrimary.label}</span>
              </span>
            </a>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export function Intro() {
  return (
    <Section tone="cream" labelledBy="intro-title" className="pt-28 lg:pt-40">
      <Container className="grid items-center gap-20 lg:grid-cols-12 lg:gap-12">
        <div className="relative lg:col-span-6">
          <MaskReveal className="relative aspect-[4/5] w-[88%] overflow-hidden rounded-2xl">
            <ParallaxMedia
              src="/images/stock/living-room.jpg"
              alt="Sunlit living room with calm neutral furnishings and soft natural light"
              sizes="(min-width: 1024px) 40vw, 85vw"
              position="center 40%"
              strength={30}
              className="absolute inset-0 h-full w-full"
            />
          </MaskReveal>
          <Reveal delay={0.35} className="absolute -bottom-12 right-0 w-[50%] overflow-hidden rounded-2xl border-[10px] border-cream shadow-[0_30px_60px_-30px_rgba(55,28,2,0.5)]">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/client/client-05.jpg"
                alt="Freshly made white bed with folded towels in a bright bedroom"
                fill
                sizes="30vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <Reveal>
            <Eyebrow>Our Philosophy</Eyebrow>
          </Reveal>
          <RevealText
            id="intro-title"
            as="h2"
            text="More Than Cleaning. It's About How Your Space Makes You Feel."
            emphasis={["Feel"]}
            className="mt-6 font-display text-[clamp(2.2rem,4vw,3.6rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
          />
          <div className="mt-8 space-y-6 text-lg leading-relaxed text-slate-brand">
            <Reveal delay={0.1}>
              <p>
                A clean environment is more than an appearance. It creates comfort at home, focus at work, and confidence for everyone who walks through the door. When the air feels fresh, the floors are safe, and the details are right, people relax and get on with what matters.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p>
                For more than 20 years, Happy Cleaning Service has cared for homes and workplaces across Los Angeles. We bring the same warmth to a family kitchen that we bring to a corporate lobby: thoughtful people, clear communication, and attention to the details others overlook.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="mt-12 grid grid-cols-3 gap-6 border-t border-espresso/12 pt-8">
            {[
              { title: "Comfort", body: "A home that feels settled." },
              { title: "Confidence", body: "Spaces ready for guests and clients." },
              { title: "Peace of mind", body: "Consistent care you can rely on." },
            ].map((item) => (
              <div key={item.title}>
                <p className="font-display text-lg font-semibold text-ink">{item.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-brand">{item.body}</p>
              </div>
            ))}
          </Reveal>
          <Reveal delay={0.3} className="mt-10">
            <Link href="/about" className="group inline-flex items-center gap-2 text-sm font-semibold text-espresso underline decoration-brand decoration-2 underline-offset-8 hover:text-brand-deep">
              Read our story
              <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

function ServiceTile({
  href,
  title,
  body,
  image,
  alt,
  className,
  sizes,
  tall = false,
}: {
  href: string;
  title: string;
  body: string;
  image: string;
  alt: string;
  className?: string;
  sizes: string;
  tall?: boolean;
}) {
  return (
    <Reveal
      className={cn(
        "group relative isolate overflow-hidden rounded-2xl bg-espresso",
        tall ? "h-[500px] md:h-[480px] lg:h-auto" : "h-[400px] lg:h-auto",
        className,
      )}
    >
      <Link href={href} className="block h-full w-full focus-visible:outline-offset-[-6px]">
        <div className="absolute inset-0 transition-transform duration-[1400ms] ease-soft group-hover:scale-[1.05]">
          <Image src={image} alt={alt} fill sizes={sizes} className="object-cover" />
        </div>
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-espresso via-espresso/35 to-espresso/0 opacity-95 transition-opacity duration-700 group-hover:opacity-100" />
        <div className="absolute inset-x-0 bottom-0 p-7 text-cream sm:p-8">
          <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-[1.9rem]">{title}</h3>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-cream/80">{body}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">
            Learn More
            <ArrowRight className="size-4 transition-transform duration-500 ease-soft group-hover:translate-x-1.5" aria-hidden />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

export function Services() {
  return (
    <Section id="services" tone="sand" labelledBy="services-title">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>Our Professional Cleaning Solutions</Eyebrow>
            </Reveal>
            <RevealText
              id="services-title"
              as="h2"
              text="Cleaning Scoped to How Your Space Is Used."
              emphasis={["Used"]}
              className="mt-6 font-display text-[clamp(2.2rem,4vw,3.6rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
            />
          </div>
          <Reveal delay={0.2} className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-slate-brand">
              From corporate headquarters to private homes, every service begins with how the space is used, who relies on it, and what consistency looks like.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-2 lg:auto-rows-[300px] lg:grid-cols-12">
          <ServiceTile
            href="/commercial-cleaning"
            title="Commercial & Corporate Cleaning"
            body="Recurring care for offices, corporate campuses, and commercial properties, scheduled around how your teams work."
            image="/images/stock/office-corridor.jpg"
            alt="Modern office corridor with glass doors and patterned carpet"
            sizes="(min-width: 1024px) 58vw, 100vw"
            tall
            className="md:col-span-2 lg:col-span-7 lg:row-span-2"
          />
          <ServiceTile
            href="/commercial-cleaning#office"
            title="Office Cleaning"
            body="Dusting, sanitizing high-touch surfaces, glass, floors, and shared rooms for everyday workplaces."
            image="/images/client/client-08.jpg"
            alt="Shared meeting space with a white table, black task chairs, and a wall planner"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="lg:col-span-5"
          />
          <ServiceTile
            href="/medical-cleaning"
            title="Medical & Healthcare Cleaning"
            body="Scoped environmental cleaning for clinics and healthcare settings, planned around facility-specific requirements."
            image="/images/stock/medical-corridor.jpg"
            alt="Clean white hospital corridor with reflective floors"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="lg:col-span-5"
          />
          <ServiceTile
            href="/government-institutional-cleaning"
            title="Government & Institutional"
            body="Consistent, accountable service for public offices, schools, and institutional buildings."
            image="/images/stock/institution-corridor.jpg"
            alt="Long institutional corridor with arched ceilings and marble floors"
            sizes="(min-width: 1024px) 30vw, 100vw"
            className="lg:col-span-4"
          />
          <ServiceTile
            href="/post-construction-cleaning"
            title="Post-Construction Cleaning"
            body="Dust removal, surface and glass cleaning, floor care, and final presentation for newly completed spaces."
            image="/images/stock/post-construction-room.jpg"
            alt="Newly finished room with wood flooring and recessed ceiling lights"
            sizes="(min-width: 1024px) 30vw, 100vw"
            className="lg:col-span-4"
          />
          <ServiceTile
            href="/residential-cleaning"
            title="Residential Cleaning"
            body="Regular, deep, and move-in or move-out cleaning for homes that deserve a calm, comfortable welcome."
            image="/images/stock/living-bright.jpg"
            alt="Bright modern living room with greenery visible through large windows"
            sizes="(min-width: 1024px) 30vw, 100vw"
            className="lg:col-span-4"
          />
          <ServiceTile
            href="/residential-cleaning#deep"
            title="Deep Cleaning"
            body="A thorough top-to-bottom clean for first-time clients, long-neglected homes, and seasonal resets."
            image="/images/client/client-11.jpg"
            alt="Primary bathroom with marble-look tile and a glass shower enclosure"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="lg:col-span-5"
          />
          <ServiceTile
            href="/residential-cleaning#airbnb"
            title="Airbnb & Vacation Rental Cleaning"
            body="Guest-ready turnovers with fresh linens, restocked essentials, and the same presentation between every stay."
            image="/images/client/client-05.jpg"
            alt="Bright bedroom with a made bed, folded towels, and built-in shelving"
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="md:col-span-2 lg:col-span-7"
          />
        </div>
      </Container>
    </Section>
  );
}
