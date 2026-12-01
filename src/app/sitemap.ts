import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

const ROUTES: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/commercial-cleaning", priority: 0.9 },
  { path: "/specialized-cleaning", priority: 0.8 },
  { path: "/medical-cleaning", priority: 0.8 },
  { path: "/post-construction-cleaning", priority: 0.8 },
  { path: "/government-institutional-cleaning", priority: 0.8 },
  { path: "/residential-cleaning", priority: 0.9 },
  { path: "/about", priority: 0.6 },
  { path: "/service-areas", priority: 0.8 },
  { path: "/contact", priority: 0.7 },
  { path: "/request-a-quote", priority: 0.9 },
  { path: "/legal/privacy-policy", priority: 0.2 },
  { path: "/legal/terms-and-conditions", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map(({ path, priority }) => ({
    url: `${SITE.url}${path}`,
    lastModified,
    priority,
  }));
}
