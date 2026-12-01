import type { Metadata } from "next";
import { InquiryForm, type InquiryKind } from "@/components/inquiry-form";
import { Container, Eyebrow, PageHero, ProcessSteps, Reveal, Section } from "@/components/ui";
import { CREDENTIALS } from "@/lib/site";

const description =
  "Request a commercial or residential cleaning quote from Happy Cleaning Service. Share your facility or home details, and our team will follow up to plan your cleaning.";

export const metadata: Metadata = {
  title: "Request a Quote",
  description,
  alternates: { canonical: "/request-a-quote" },
  openGraph: { title: "Request a Quote | Happy Cleaning Service", description, url: "/request-a-quote" },
};

const NEXT_STEPS = [
  { title: "Share your details", body: "Choose the pathway that fits. Commercial and residential requests have their own questions." },
  { title: "We review your request", body: "Our team reviews the scope, property or facility details, and any access requirements." },
  { title: "We follow up to plan", body: "We confirm the details with you and, for commercial work, schedule a cleaning assessment." },
];

export default async function RequestAQuotePage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  const initialKind: InquiryKind = type === "residential" ? "residential" : "commercial";

  return (
    <main id="main">
      <PageHero
        eyebrow="Request a Quote"
        title="Tell Us About Your Space. We'll Build the Right Plan."
        emphasis={["Plan"]}
        lead="Choose the pathway that fits. Every request is reviewed by our team, and we'll follow up to confirm the details and talk through your options."
        image="/images/stock/office-interior.jpg"
        imageAlt="Bright modern office interior with natural light"
        caption="Commercial & residential pathways"
      />

      <Section className="pt-20 lg:pt-24">
        <Container className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Reveal>
              <Eyebrow>What Happens Next</Eyebrow>
            </Reveal>
            <div className="mt-10">
              <ProcessSteps steps={NEXT_STEPS} />
            </div>
            <Reveal delay={0.2} className="mt-14 rounded-2xl bg-sand p-7">
              <p className="font-display text-lg font-semibold text-ink">Why clients trust us</p>
              <ul className="mt-5 space-y-3 text-[15px] text-slate-brand">
                {CREDENTIALS.map((item) => (
                  <li key={item.label} className="flex gap-3">
                    <span aria-hidden className="mt-2.5 h-px w-5 shrink-0 bg-brand" />
                    {item.label}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-8">
            <InquiryForm initialKind={initialKind} options={["commercial", "residential"]} />
          </Reveal>
        </Container>
      </Section>
    </main>
  );
}
