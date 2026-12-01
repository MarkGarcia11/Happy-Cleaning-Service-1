import type { Metadata } from "next";
import { Hero, Intro, Services } from "@/components/home/home-top";
import {
  CommercialSpotlight,
  FinalCTA,
  ProcessSection,
  ServiceAreasSection,
  Testimonials,
  WhyUs,
  WorkGallery,
} from "@/components/home/home-bottom";

export const metadata: Metadata = {
  title: "Commercial & Residential Cleaning in Greater Los Angeles",
  description:
    "Professional commercial, corporate, medical, institutional, post-construction, and residential cleaning from Happy Cleaning Service. Over 20 years of dependable service in Greater Los Angeles.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Happy Cleaning Service | A Higher Standard of Clean",
    description: "A more reliable cleaning partner for your facility, and a warm, thorough clean for your home.",
    url: "/",
  },
};

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <Intro />
      <Services />
      <WhyUs />
      <ProcessSection />
      <CommercialSpotlight />
      <WorkGallery />
      <Testimonials />
      <ServiceAreasSection />
      <FinalCTA />
    </main>
  );
}
