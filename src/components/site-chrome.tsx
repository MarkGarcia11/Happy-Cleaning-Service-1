"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { NAV, SERVICE_AREAS, SITE } from "@/lib/site";
import { Button, Container, EASE, cn } from "@/components/ui";

export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link href="/" aria-label={`${SITE.name}, home`} className={cn("group inline-flex items-center gap-3", className)}>
      <svg viewBox="0 0 40 40" aria-hidden className="size-10 shrink-0 transition-transform duration-700 ease-soft group-hover:rotate-[18deg]">
        <circle cx="20" cy="20" r="19" className="fill-brand" />
        <path d="M11 23.5c3.6-6.8 14.4-6.8 18 0" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="15" cy="16" r="2.2" fill="#fff" />
        <circle cx="25" cy="16" r="2.2" fill="#fff" />
      </svg>
      <span className="leading-none">
        <span className={cn("block font-display text-[17px] font-bold tracking-tight", tone === "light" ? "text-cream" : "text-espresso")}>
          Happy Cleaning
        </span>
        <span className={cn("mt-1 block text-[10px] font-semibold uppercase tracking-[0.3em]", tone === "light" ? "text-cream/70" : "text-slate-brand")}>
          Service
        </span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isHome = pathname === "/";
  const onDark = isHome && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,box-shadow,padding,border-color] duration-500 ease-soft",
          scrolled || open
            ? "border-white/60 bg-cream/85 py-3 shadow-[0_12px_40px_-24px_rgba(55,28,2,0.45)] backdrop-blur-xl"
            : "border-transparent bg-transparent py-5",
        )}
      >
        <Container className="flex items-center justify-between gap-6">
          <Logo tone={onDark ? "light" : "dark"} />

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-7">
              {NAV.map((item) => {
                const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative py-2 text-[14px] font-medium tracking-wide transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-500 after:ease-soft",
                        active ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
                        onDark ? "text-cream hover:text-white" : "text-espresso hover:text-brand-deep",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden xl:block">
              <Button href="/request-a-quote" size="sm" variant={onDark ? "light" : "primary"}>
                Request a Quote
              </Button>
            </div>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
              className={cn(
                "grid size-11 place-items-center rounded-full transition-colors duration-300 xl:hidden",
                onDark ? "text-cream hover:bg-white/10" : "text-espresso hover:bg-espresso/5",
              )}
            >
              {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
            </button>
          </div>
        </Container>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-cream pb-10 pt-28 xl:hidden"
          >
            <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_100%_0%,rgba(244,124,54,0.18),transparent)]" />
            <Container>
              <nav aria-label="Mobile">
                <ul className="divide-y divide-espresso/10 border-y border-espresso/10">
                  {NAV.map((item, i) => (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.08 + i * 0.05, duration: 0.6, ease: EASE }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between py-5 font-display text-2xl font-semibold tracking-tight text-espresso"
                      >
                        {item.label}
                        <ArrowUpRight className="size-5 text-brand" aria-hidden />
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>
              <div className="mt-10 grid gap-5">
                <Button href="/request-a-quote" onClick={() => setOpen(false)} className="w-full">
                  Request a Quote
                </Button>
                <a href={SITE.phonePrimary.href} className="inline-flex items-center gap-3 font-semibold text-espresso">
                  <Phone className="size-5 text-brand" aria-hidden />
                  {SITE.phonePrimary.label}
                </a>
                <p className="text-sm leading-relaxed text-slate-brand">
                  Commercial, residential, medical, institutional, and post-construction cleaning across Greater Los Angeles.
                </p>
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

const FOOTER_COMMERCIAL = [
  { label: "Commercial Cleaning", href: "/commercial-cleaning" },
  { label: "Office & Corporate", href: "/commercial-cleaning#office" },
  { label: "Common-Area Maintenance", href: "/commercial-cleaning#common-areas" },
  { label: "Medical & Healthcare", href: "/medical-cleaning" },
  { label: "Government & Institutional", href: "/government-institutional-cleaning" },
  { label: "Post-Construction", href: "/post-construction-cleaning" },
];

const FOOTER_RESIDENTIAL = [
  { label: "Residential Cleaning", href: "/residential-cleaning" },
  { label: "Regular Cleaning", href: "/residential-cleaning#regular" },
  { label: "Deep Cleaning", href: "/residential-cleaning#deep" },
  { label: "Move-In & Move-Out", href: "/residential-cleaning#move" },
  { label: "Airbnb & Vacation Rentals", href: "/residential-cleaning#airbnb" },
];

const FOOTER_COMPANY = [
  { label: "About Us", href: "/about" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Specialized Cleaning", href: "/specialized-cleaning" },
  { label: "Contact", href: "/contact" },
  { label: "Request a Quote", href: "/request-a-quote" },
];

function FooterColumn({ title, links, className }: { title: string; links: { label: string; href: string }[]; className?: string }) {
  return (
    <div className={className}>
      <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-cream">{title}</h2>
      <ul className="mt-6 space-y-3.5 text-[15px]">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="transition-colors duration-300 hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  const socials = SITE.social.filter((item) => item.href);
  return (
    <footer className="relative overflow-hidden bg-espresso text-cream/80">
      <div aria-hidden className="grain absolute inset-0 opacity-[0.06]" />
      <Container className="relative grid gap-14 py-20 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
        <div className="sm:col-span-2 lg:col-span-3">
          <Logo tone="light" />
          <p className="mt-6 max-w-xs text-[15px] leading-relaxed">
            Locally owned professional cleaning for homes, offices, healthcare and institutional facilities, and post-construction projects across Greater Los Angeles.
          </p>
          {socials.length > 0 ? (
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm">
              {socials.map((item) => (
                <li key={item.label}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-white hover:underline">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
          <div className="mt-8">
            <Button href="/request-a-quote" variant="light" size="sm">
              Request a Quote
            </Button>
          </div>
        </div>

        <FooterColumn title="Commercial Services" links={FOOTER_COMMERCIAL} className="lg:col-span-2" />
        <FooterColumn title="Residential Services" links={FOOTER_RESIDENTIAL} className="lg:col-span-2" />
        <FooterColumn title="Company" links={FOOTER_COMPANY} className="lg:col-span-2" />

        <div className="lg:col-span-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-cream">Contact</h2>
          <ul className="mt-6 space-y-4 text-[15px]">
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
              <span>
                <a href={SITE.phonePrimary.href} className="hover:text-white">{SITE.phonePrimary.label}</a>
                <span className="block text-sm text-cream/60">Toll-free {SITE.phoneTollFree.label}</span>
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
              <a href={`mailto:${SITE.email}`} className="break-all hover:text-white">{SITE.email}</a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
              <span>
                {SITE.city}, {SITE.region}
                <span className="block border-b border-dashed border-cream/30 text-sm text-cream/60">{SITE.address}</span>
              </span>
            </li>
          </ul>
          <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.22em] text-cream">Service Areas</h3>
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {SERVICE_AREAS.map((area) => (
              <li key={area.id}>
                <Link href={`/service-areas#${area.id}`} className="underline-offset-4 hover:text-white hover:underline">
                  {area.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="relative border-t border-white/10">
        <Container className="flex flex-col gap-4 py-6 text-xs text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Happy Cleaning Service. All rights reserved.</p>
          <nav aria-label="Legal" className="flex gap-6">
            <Link href="/legal/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/legal/terms-and-conditions" className="hover:text-white">Terms and Conditions</Link>
          </nav>
        </Container>
      </div>
    </footer>
  );
}
