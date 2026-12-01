import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { InquiryForm } from "@/components/inquiry-form";
import { Container, Eyebrow, PageHero, Reveal, Section } from "@/components/ui";
import { SITE } from "@/lib/site";

const description =
  "Contact Happy Cleaning Service in Los Angeles by phone, email, or our inquiry form. Tell us about your home or facility, and our team will follow up.";

export const metadata: Metadata = {
  title: "Contact Us",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact Happy Cleaning Service", description, url: "/contact" },
};

export default function ContactPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Contact"
        title="Let's Talk About Your Space."
        emphasis={["Space"]}
        lead="Tell us a little about your home or facility. Our team will follow up to understand what you need and recommend the right next step."
        image="/images/stock/meeting-room.jpg"
        imageAlt="Modern conference room with glass walls and orange chairs"
        caption="Speak with our team by phone, email, or form"
      />

      <Section className="pt-20 lg:pt-24">
        <Container className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Contact Information</Eyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="mt-10 divide-y divide-espresso/10 border-y border-espresso/10">
                <li className="flex gap-5 py-7">
                  <Phone className="mt-1 size-5 shrink-0 text-brand" aria-hidden />
                  <div>
                    <p className="text-sm font-semibold text-ink">Phone</p>
                    <a href={SITE.phonePrimary.href} className="mt-1 block font-display text-xl font-semibold text-espresso hover:text-brand-deep">
                      {SITE.phonePrimary.label}
                    </a>
                    <a href={SITE.phoneTollFree.href} className="mt-1 block text-sm text-slate-brand hover:text-brand-deep">
                      Toll-free {SITE.phoneTollFree.label}
                    </a>
                  </div>
                </li>
                <li className="flex gap-5 py-7">
                  <Mail className="mt-1 size-5 shrink-0 text-brand" aria-hidden />
                  <div>
                    <p className="text-sm font-semibold text-ink">Email</p>
                    <a href={`mailto:${SITE.email}`} className="mt-1 block break-all font-display text-lg font-semibold text-espresso hover:text-brand-deep">
                      {SITE.email}
                    </a>
                  </div>
                </li>
                <li className="flex gap-5 py-7">
                  <MapPin className="mt-1 size-5 shrink-0 text-brand" aria-hidden />
                  <div>
                    <p className="text-sm font-semibold text-ink">Location</p>
                    <p className="mt-1 text-[15px] text-slate-brand">{SITE.city}, {SITE.region}</p>
                    <p className="mt-1 rounded-md border border-dashed border-brand/60 bg-brand-tint px-2 py-1 text-xs font-medium text-brand-deep">
                      {SITE.address}
                    </p>
                  </div>
                </li>
                <li className="flex gap-5 py-7">
                  <Clock className="mt-1 size-5 shrink-0 text-brand" aria-hidden />
                  <div>
                    <p className="text-sm font-semibold text-ink">Business hours</p>
                    <p className="mt-1 rounded-md border border-dashed border-brand/60 bg-brand-tint px-2 py-1 text-xs font-medium text-brand-deep">
                      {SITE.hours}
                    </p>
                  </div>
                </li>
              </ul>
            </Reveal>
            <Reveal delay={0.2} className="mt-10 text-[15px] leading-relaxed text-slate-brand">
              <p>
                Looking for a specific service?{" "}
                <Link href="/commercial-cleaning" className="font-semibold text-espresso underline decoration-brand underline-offset-4 hover:text-brand-deep">
                  Commercial
                </Link>
                ,{" "}
                <Link href="/residential-cleaning" className="font-semibold text-espresso underline decoration-brand underline-offset-4 hover:text-brand-deep">
                  residential
                </Link>
                , and{" "}
                <Link href="/specialized-cleaning" className="font-semibold text-espresso underline decoration-brand underline-offset-4 hover:text-brand-deep">
                  specialized
                </Link>{" "}
                cleaning details are available on their own pages.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <InquiryForm initialKind="general" options={["general", "commercial", "residential"]} />
          </Reveal>
        </Container>
      </Section>
    </main>
  );
}
