import type { MetadataRoute } from "next";
import { CASES } from "@/lib/cases";
import { SERVICE_LINKS, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entry = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly"
  ) => ({ url: `${SITE_URL}${path}`, lastModified: now, changeFrequency, priority });

  return [
    entry("/", 1, "weekly"),
    ...SERVICE_LINKS.map((s) => entry(s.href, 0.9)),
    entry("/bedrijven", 0.9),
    entry("/events", 0.9),
    entry("/werk", 0.8),
    ...CASES.map((c) => entry(`/bedrijven/${c.slug}`, 0.7)),
    entry("/over", 0.5, "yearly"),
    entry("/contact", 0.5, "yearly"),
  ];
}
