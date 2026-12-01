import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, Eyebrow, Reveal, Section } from "@/components/ui";
import { SITE } from "@/lib/site";

type DocSlug = "privacy-policy" | "terms-and-conditions";

const DOCS: Record<DocSlug, { title: string; intro: string; sections: { heading: string; body: string[] }[] }> = {
  "privacy-policy": {
    title: "Privacy Policy",
    intro: "This policy explains what information Happy Cleaning Service collects through this website and how we use it.",
    sections: [
      {
        heading: "Who we are",
        body: [`${SITE.name}, ${SITE.city}, ${SITE.region}. Email ${SITE.email} or call ${SITE.phonePrimary.label}.`],
      },
      {
        heading: "Information we collect",
        body: [
          "When you request a quote or contact us, we collect the details you provide, such as your name, email address, phone number, company name, property or facility information, and any message you include. This website does not require an account.",
        ],
      },
      {
        heading: "How we use your information",
        body: [
          "We use your information to respond to your inquiry, prepare a cleaning proposal, schedule an assessment, and keep records of our conversations about your service.",
        ],
      },
      {
        heading: "Service providers",
        body: [
          "Form submissions are stored in a PostgreSQL database hosted by our infrastructure provider. If email notifications are enabled, messages are sent through our email service provider.",
          "[PLACEHOLDER: Confirm hosting and email providers before publication.]",
        ],
      },
      {
        heading: "Retention and your choices",
        body: [
          "[PLACEHOLDER: Define the retention period for inquiry records.]",
          "You may ask us to access, correct, or delete the information you have provided by contacting us at the details above.",
        ],
      },
    ],
  },
  "terms-and-conditions": {
    title: "Terms and Conditions",
    intro: "These terms govern use of this website. Service agreements are provided separately in writing.",
    sections: [
      {
        heading: "Website use",
        body: [
          "This website provides general information about Happy Cleaning Service. We make reasonable efforts to keep information accurate, but descriptions of services may change.",
        ],
      },
      {
        heading: "Quotes and proposals",
        body: [
          "Information on this website is not a quote. Pricing, scope, and schedules are confirmed in writing after an assessment of your home or facility.",
        ],
      },
      {
        heading: "Service agreements",
        body: [
          "[PLACEHOLDER: Service agreement terms, payment terms, cancellation and rescheduling policy, and limitation of liability, to be provided by Happy Cleaning Service and reviewed by counsel.]",
        ],
      },
      {
        heading: "Insurance and qualifications",
        body: [
          "Our services are insured. Insurance details are shared on request. We do not represent any certification, approval, or contract that has not been verified and documented in writing.",
        ],
      },
      {
        heading: "Governing law",
        body: ["[PLACEHOLDER: Governing law and jurisdiction, to be confirmed by counsel.]"],
      },
    ],
  },
};

function isDocSlug(slug: string): slug is DocSlug {
  return slug in DOCS;
}

export function generateStaticParams() {
  return (Object.keys(DOCS) as DocSlug[]).map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!isDocSlug(slug)) return {};
  return {
    title: DOCS[slug].title,
    description: DOCS[slug].intro,
    alternates: { canonical: `/legal/${slug}` },
    robots: { index: false, follow: true },
  };
}

export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isDocSlug(slug)) notFound();
  const doc = DOCS[slug];

  return (
    <main id="main">
      <Section className="pt-36 lg:pt-44">
        <Container className="max-w-3xl">
          <Reveal>
            <Eyebrow>Legal</Eyebrow>
          </Reveal>
          <h1 className="mt-6 font-display text-[clamp(2.4rem,5vw,4rem)] font-semibold leading-[1.05] tracking-[-0.025em] text-ink">{doc.title}</h1>
          <p className="mt-6 text-lg leading-relaxed text-slate-brand">{doc.intro}</p>
          <p className="mt-8 rounded-xl border border-dashed border-brand/60 bg-brand-tint px-5 py-4 text-sm font-medium text-brand-deep">
            [PLACEHOLDER: Draft. Requires review by the business owner and legal counsel before publication.]
          </p>
          <div className="mt-14 space-y-12">
            {doc.sections.map((section) => (
              <section key={section.heading} aria-labelledby={section.heading.replace(/\W+/g, "-").toLowerCase()}>
                <h2 id={section.heading.replace(/\W+/g, "-").toLowerCase()} className="font-display text-2xl font-semibold tracking-tight text-ink">
                  {section.heading}
                </h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="mt-4 text-[15px] leading-relaxed text-slate-brand">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </Container>
      </Section>
    </main>
  );
}
