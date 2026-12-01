"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useRef, type ReactNode } from "react";
import { MotionConfig, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Check } from "lucide-react";

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/* ------------------------------ Providers -------------------------------- */

/** Respects the visitor's reduced-motion setting across all Motion components. */
export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/* ------------------------------ Layout ----------------------------------- */

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12", className)}>{children}</div>;
}

const TONES = {
  cream: "bg-cream text-ink",
  sand: "bg-sand text-ink",
  white: "bg-white text-ink",
  espresso: "bg-espresso text-cream",
} as const;

export function Section({
  children,
  tone = "cream",
  id,
  className,
  labelledBy,
}: {
  children: ReactNode;
  tone?: keyof typeof TONES;
  id?: string;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("relative overflow-hidden py-24 sm:py-28 lg:py-36", TONES[tone], className)}
    >
      {children}
    </section>
  );
}

/* ------------------------------ Motion ----------------------------------- */

export function Reveal({
  children,
  delay = 0,
  y = 26,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 1, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

type HeadingTag = "h1" | "h2" | "h3" | "p";

/** Word-by-word masked reveal for headings. Emphasis words render as italic serif accents. */
export function RevealText({
  text,
  emphasis = [],
  emphasisClassName = "text-brand-deep",
  as = "h2",
  className,
  delay = 0,
  id,
}: {
  text: string;
  emphasis?: string[];
  emphasisClassName?: string;
  as?: HeadingTag;
  className?: string;
  delay?: number;
  id?: string;
}) {
  const Tag = as;
  const words = text.split(" ");
  return (
    <Tag id={id} className={className}>
      {words.map((word, i) => {
        const bare = word.replace(/[^\p{L}]/gu, "");
        const isEmphasis = emphasis.includes(bare);
        return (
          <Fragment key={`${word}-${i}`}>
            <span className="-mb-[0.1em] inline-block overflow-hidden pb-[0.1em] align-top">
              <motion.span
                className={cn("inline-block", isEmphasis && `font-serif font-normal italic ${emphasisClassName}`)}
                initial={{ y: "105%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, margin: "-5% 0px" }}
                transition={{ duration: 1.1, delay: delay + i * 0.07, ease: EASE }}
              >
                {word}
              </motion.span>
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        );
      })}
    </Tag>
  );
}

/** Line-by-line entrance used in the hero. Runs on mount. */
export function LineMask({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <span className={cn("-mb-[0.12em] block overflow-hidden pb-[0.12em]", className)}>
      <motion.span
        className="block"
        initial={{ y: "105%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.25, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Soft upward mask reveal for imagery. `immediate` runs on mount (used for the hero). */
export function MaskReveal({
  children,
  className,
  delay = 0,
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  if (immediate) {
    return (
      <motion.div
        className={className}
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{ duration: 1.6, delay, ease: EASE }}
      >
        {children}
      </motion.div>
    );
  }
  return (
    <motion.div
      className={className}
      initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 1.5, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Image with gentle scroll-linked parallax. Only transform is animated. */
export function ParallaxMedia({
  src,
  alt,
  sizes,
  priority = false,
  position = "center",
  strength = 50,
  className,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  position?: string;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-strength, strength]);
  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div className="absolute inset-x-0 -top-[8%] -bottom-[8%]" style={{ y: reduce ? 0 : y }}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
          style={{ objectPosition: position }}
        />
      </motion.div>
    </div>
  );
}

/* ------------------------------ Typography ------------------------------- */

export function Eyebrow({ children, light = false, className }: { children: ReactNode; light?: boolean; className?: string }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em]",
        light ? "text-cream/85" : "text-brand-deep",
        className,
      )}
    >
      <span aria-hidden className={cn("h-px w-9", light ? "bg-cream/60" : "bg-brand")} />
      {children}
    </p>
  );
}

/* ------------------------------ Buttons ---------------------------------- */

type ButtonVariant = "primary" | "light" | "outline" | "glass";

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-white shadow-[0_18px_40px_-16px_rgba(244,124,54,0.75)] hover:bg-brand-deep hover:shadow-[0_22px_44px_-14px_rgba(184,79,18,0.8)]",
  light: "bg-cream text-espresso shadow-[0_18px_40px_-20px_rgba(0,0,0,0.5)] hover:bg-white",
  outline: "border border-espresso/20 bg-white/50 text-espresso hover:border-brand hover:text-brand-deep",
  glass: "glass text-cream hover:bg-white/20",
};

export function Button({
  href,
  children,
  variant = "primary",
  arrow = true,
  size = "md",
  className,
  onClick,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  arrow?: boolean;
  size?: "md" | "sm";
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "group inline-flex items-center justify-center gap-3 rounded-full font-semibold tracking-wide transition-[background-color,color,box-shadow,border-color,transform] duration-500 ease-soft hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/40 focus-visible:ring-offset-2 focus-visible:ring-offset-cream",
        size === "sm" ? "min-h-11 px-5 py-2.5 text-sm" : "min-h-12 px-7 py-3.5 text-[15px]",
        BUTTON_VARIANTS[variant],
        className,
      )}
    >
      <span>{children}</span>
      {arrow ? (
        <span
          aria-hidden
          className="grid size-7 place-items-center rounded-full bg-black/10 transition-transform duration-500 ease-soft group-hover:translate-x-1 group-hover:-rotate-45"
        >
          <ArrowRight className="size-4" />
        </span>
      ) : null}
    </Link>
  );
}

/* ------------------------------ Page sections ---------------------------- */

export function PageHero({
  eyebrow,
  title,
  emphasis = [],
  lead,
  image,
  imageAlt,
  imagePosition = "center",
  caption,
  children,
}: {
  eyebrow: string;
  title: string;
  emphasis?: string[];
  lead: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  caption?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-cream pb-20 pt-32 sm:pt-36 lg:pb-28 lg:pt-44">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 size-[620px] rounded-full bg-[radial-gradient(closest-side,rgba(244,124,54,0.2),transparent)]"
      />
      <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <Reveal>
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
          <RevealText
            as="h1"
            text={title}
            emphasis={emphasis}
            className="mt-6 font-display text-[clamp(2.4rem,5vw,4.6rem)] font-semibold leading-[1.04] tracking-[-0.025em] text-ink"
          />
          <Reveal delay={0.3}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-brand">{lead}</p>
          </Reveal>
          {children ? <Reveal delay={0.4} className="mt-10 flex flex-wrap gap-4">{children}</Reveal> : null}
        </div>
        <div className="relative lg:col-span-6">
          <MaskReveal className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[16/11] lg:aspect-[4/5]">
            <ParallaxMedia
              src={image}
              alt={imageAlt}
              sizes="(min-width: 1024px) 45vw, 100vw"
              priority
              position={imagePosition}
              className="absolute inset-0 h-full w-full"
            />
          </MaskReveal>
          {caption ? (
            <div className="glass-light absolute -bottom-6 left-4 right-4 rounded-2xl p-5 sm:left-auto sm:right-8 sm:max-w-xs">
              <p className="text-sm leading-relaxed text-espresso">{caption}</p>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}

export function CredentialStrip({
  items,
  tone = "light",
}: {
  items: ReadonlyArray<{ label: string }>;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <ul className={cn("grid grid-cols-1 gap-px overflow-hidden rounded-2xl sm:grid-cols-2 lg:grid-cols-4", dark ? "bg-white/15" : "bg-mist")}>
      {items.map((item) => (
        <li
          key={item.label}
          className={cn("flex items-center gap-3 px-5 py-5", dark ? "bg-espresso/60 text-cream backdrop-blur-md" : "bg-white text-ink")}
        >
          <span
            className={cn("grid size-8 shrink-0 place-items-center rounded-full", dark ? "bg-brand text-white" : "bg-brand-soft text-brand-deep")}
          >
            <Check className="size-4" strokeWidth={2.6} aria-hidden />
          </span>
          <span className="text-sm font-semibold leading-snug">{item.label}</span>
        </li>
      ))}
    </ul>
  );
}

export function ScopeGrid({
  items,
  columns = "md:grid-cols-2 xl:grid-cols-3",
}: {
  items: ReadonlyArray<{ title: string; body: string }>;
  columns?: string;
}) {
  return (
    <ul className={cn("grid gap-x-10 gap-y-12", columns)}>
      {items.map((item, i) => (
        <li key={item.title} className="border-t border-espresso/15 pt-7">
          <span className="font-serif text-lg italic text-brand-deep">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-ink">{item.title}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-brand">{item.body}</p>
        </li>
      ))}
    </ul>
  );
}

/** Vertical process timeline. The connecting line fills as the visitor scrolls. */
export function ProcessSteps({
  steps,
  tone = "light",
}: {
  steps: ReadonlyArray<{ title: string; body: string }>;
  tone?: "light" | "dark";
}) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 65%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const dark = tone === "dark";
  return (
    <ol ref={ref} className="relative">
      <span aria-hidden className={cn("absolute bottom-5 left-5 top-5 w-px", dark ? "bg-white/15" : "bg-espresso/12")} />
      <motion.span
        aria-hidden
        className="absolute bottom-5 left-5 top-5 w-px origin-top bg-linear-to-b from-brand to-brand-deep"
        style={{ scaleY }}
      />
      {steps.map((step, i) => (
        <motion.li
          key={step.title}
          initial={{ opacity: 0, x: 18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.9, ease: EASE }}
          className="relative grid grid-cols-[40px_1fr] gap-6 pb-12 last:pb-0 sm:gap-8"
        >
          <span
            className={cn(
              "relative z-10 grid size-10 place-items-center rounded-full text-xs font-semibold tracking-wider ring-8",
              dark ? "bg-espresso text-brand ring-espresso" : "border border-brand/40 bg-cream text-brand-deep ring-cream",
            )}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className={cn("font-display text-xl font-semibold tracking-tight sm:text-2xl", dark ? "text-cream" : "text-ink")}>
              {step.title}
            </h3>
            <p className={cn("mt-2.5 max-w-lg text-[15px] leading-relaxed", dark ? "text-cream/70" : "text-slate-brand")}>
              {step.body}
            </p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}

export function CTABand({
  eyebrow,
  title,
  emphasis = [],
  body,
  primary,
  secondary,
}: {
  eyebrow?: string;
  title: string;
  emphasis?: string[];
  body: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden bg-espresso py-24 text-cream sm:py-28 lg:py-32">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(70%_90%_at_100%_0%,rgba(244,124,54,0.38),transparent_60%),radial-gradient(60%_80%_at_0%_100%,rgba(188,141,19,0.22),transparent_60%)]"
      />
      <div aria-hidden className="grain absolute inset-0 -z-10 opacity-[0.07]" />
      <Container className="grid items-end gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {eyebrow ? <Eyebrow light>{eyebrow}</Eyebrow> : null}
          <RevealText
            id="cta-title"
            as="h2"
            text={title}
            emphasis={emphasis}
            emphasisClassName="text-brand"
            className="mt-6 font-display text-[clamp(2.2rem,4.6vw,4rem)] font-semibold leading-[1.05] tracking-[-0.02em]"
          />
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/75">{body}</p>
          </Reveal>
        </div>
        <Reveal delay={0.3} className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
          <Button href={primary.href}>{primary.label}</Button>
          {secondary ? (
            <Button href={secondary.href} variant="glass" arrow={false}>
              {secondary.label}
            </Button>
          ) : null}
        </Reveal>
      </Container>
    </section>
  );
}
