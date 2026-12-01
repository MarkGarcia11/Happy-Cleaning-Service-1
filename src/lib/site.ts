import { z } from "zod";

/* -------------------------------------------------------------------------- */
/*  Business information                                                      */
/*  Verified details come from the existing website. Items in [brackets] are  */
/*  editable placeholders that must be confirmed by the client before launch. */
/* -------------------------------------------------------------------------- */

export const SITE = {
  name: "Happy Cleaning Service",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://happydeepcleaning.com",
  description:
    "Professional residential and commercial cleaning across Greater Los Angeles. Over 20 years of dependable service for offices, medical and institutional facilities, post-construction projects, and homes.",
  phonePrimary: { label: "213-772-0921", href: "tel:+12137720921" },
  phoneTollFree: { label: "1-866-894-1372", href: "tel:+18668941372" },
  email: "Happydeepcleaning@gmail.com",
  city: "Los Angeles",
  region: "California",
  // [PLACEHOLDER] Confirm the street address and business hours before publication.
  address: "[Add street address]",
  hours: "[Add business hours]",
  // Add full profile URLs here; empty entries are hidden in the footer.
  social: [
    { label: "Instagram", href: "" },
    { label: "Facebook", href: "" },
    { label: "Google Business Profile", href: "" },
  ] as { label: string; href: string }[],
};

export const NAV: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "Commercial Cleaning", href: "/commercial-cleaning" },
  { label: "Specialized Cleaning", href: "/specialized-cleaning" },
  { label: "Residential Cleaning", href: "/residential-cleaning" },
  { label: "About Us", href: "/about" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Contact", href: "/contact" },
];

/** Verified on the existing website: 20+ years, trained and insured professionals. */
/** [CONFIRM] Satisfaction Guarantee wording must be approved by the client before publication. */
export const CREDENTIALS: { label: string }[] = [
  { label: "20+ Years of Experience" },
  { label: "Trained Professionals" },
  { label: "Insured Cleaning Services" },
  { label: "Satisfaction Guarantee" },
];

/** Locations named on the existing website. Coverage must be confirmed by the client. */
export const SERVICE_AREAS: { id: string; name: string; summary: string }[] = [
  {
    id: "los-angeles",
    name: "Los Angeles",
    summary: "Residential, commercial, and office cleaning throughout the city. Our home base is in Los Angeles.",
  },
  {
    id: "san-fernando-valley",
    name: "San Fernando Valley",
    summary: "Residential, Airbnb, and commercial cleaning across the San Fernando Valley.",
  },
  { id: "glendale", name: "Glendale", summary: "Residential and commercial cleaning in Glendale." },
  { id: "burbank", name: "Burbank", summary: "Residential and commercial cleaning in Burbank." },
  {
    id: "orange-county",
    name: "Orange County",
    summary: "Commercial and residential service in Orange County, subject to scheduling confirmation.",
  },
  {
    id: "riverside",
    name: "Riverside",
    summary: "Commercial and residential service in Riverside, subject to scheduling confirmation.",
  },
];

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    telephone: SITE.phonePrimary.label,
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.city,
      addressRegion: "CA",
      addressCountry: "US",
    },
    areaServed: SERVICE_AREAS.map((area) => ({ "@type": "Place", name: area.name })),
    knowsAbout: [
      "Commercial cleaning",
      "Office cleaning",
      "Healthcare facility cleaning",
      "Post-construction cleaning",
      "Residential cleaning",
      "Airbnb and vacation rental cleaning",
    ],
  };
}

export function serviceJsonLd(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${SITE.url}${path}`,
    provider: { "@type": "LocalBusiness", name: SITE.name, telephone: SITE.phonePrimary.label },
    areaServed: SERVICE_AREAS.map((area) => area.name),
  };
}

/* -------------------------------------------------------------------------- */
/*  Inquiry form options and validation (shared by the browser and the API)    */
/* -------------------------------------------------------------------------- */

export const COMMERCIAL_SERVICES = [
  "Office & corporate cleaning",
  "Common-area maintenance",
  "Medical & healthcare facility support",
  "Government & institutional facilities",
  "Post-construction cleaning",
  "Property management & multi-site programs",
] as const;

export const RESIDENTIAL_SERVICES = [
  "Regular cleaning",
  "Deep cleaning",
  "Move-in / move-out cleaning",
  "Kitchen & bathroom focus",
  "Airbnb & vacation rental turnovers",
] as const;

export const FACILITY_TYPES = [
  "Office / corporate",
  "Medical or healthcare",
  "Government or institutional",
  "Retail or hospitality",
  "Property management (multi-unit)",
  "Construction / post-construction",
  "Other",
] as const;

export const FREQUENCIES = ["One-time", "Weekly", "2–3 times per week", "Daily", "Monthly", "Not sure yet"] as const;
export const PROPERTY_TYPES = ["House", "Apartment or condo", "Townhouse", "Vacation rental / Airbnb"] as const;
export const BEDROOMS = ["Studio", "1", "2", "3", "4", "5+"] as const;
export const BATHROOMS = ["1", "1.5", "2", "2.5", "3", "4+"] as const;
export const CONTACT_TOPICS = [
  "Commercial cleaning",
  "Residential cleaning",
  "Specialized cleaning",
  "Something else",
] as const;

const honeypot = z.string().max(0).optional();
const startedAt = z.number().int().positive();
const requiredText = (max: number) => z.string().trim().min(1, "This field is required.").max(max);
const optionalText = (max: number) => z.string().trim().max(max).optional();
const emailField = z.string().trim().email("Enter a valid email address.").max(254);
const phoneField = z.string().trim().min(7, "Enter a valid phone number.").max(30);

const commercialSchema = z.object({
  kind: z.literal("commercial"),
  website: honeypot,
  startedAt,
  fullName: requiredText(120),
  companyName: requiredText(160),
  email: emailField,
  phone: phoneField,
  facilityType: z.enum(FACILITY_TYPES),
  facilityLocation: requiredText(200),
  squareFootage: optionalText(40),
  facilityCount: optionalText(40),
  services: z.array(z.enum(COMMERCIAL_SERVICES)).min(1, "Select at least one service."),
  frequency: z.enum(FREQUENCIES),
  startDate: optionalText(40),
  requirements: optionalText(2000),
});

const residentialSchema = z.object({
  kind: z.literal("residential"),
  website: honeypot,
  startedAt,
  fullName: requiredText(120),
  email: emailField,
  phone: phoneField,
  propertyType: z.enum(PROPERTY_TYPES),
  propertySize: optionalText(40),
  bedrooms: z.enum(BEDROOMS),
  bathrooms: z.enum(BATHROOMS),
  services: z.array(z.enum(RESIDENTIAL_SERVICES)).min(1, "Select at least one service."),
  preferredDate: optionalText(40),
  message: optionalText(2000),
});

const generalSchema = z.object({
  kind: z.literal("general"),
  website: honeypot,
  startedAt,
  fullName: requiredText(120),
  email: emailField,
  phone: optionalText(30),
  topic: z.enum(CONTACT_TOPICS),
  message: z.string().trim().min(10, "Please share a few details (at least 10 characters).").max(2000),
});

export const inquirySchema = z.discriminatedUnion("kind", [commercialSchema, residentialSchema, generalSchema]);
export type InquiryInput = z.input<typeof inquirySchema>;
