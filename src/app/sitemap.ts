import type { MetadataRoute } from "next";
import { SITE_URL, TREATMENT_SLUGS, CLINIC_LOCATION_SLUGS } from "@/lib/sitemap";
import { getPublishedPosts } from "@/lib/posts";

/**
 * Regenerate sitemap periodically so posts with a future `date` appear after their
 * publish day without redeploying. Same cadence as `/post/[slug]` (3600s).
 */
export const revalidate = 3600;

/** Fixed release date for static & treatment pages so lastmod stays honest for Googlebot. */
const CORE_LAST_MODIFIED = new Date("2026-12-08T00:00:00.000Z");

function parseDateSafe(dateStr?: string): Date {
  if (!dateStr) return CORE_LAST_MODIFIED;
  const parsed = new Date(`${dateStr}T00:00:00.000Z`);
  return Number.isNaN(parsed.getTime()) ? CORE_LAST_MODIFIED : parsed;
}

export default function sitemap(): MetadataRoute.Sitemap {
  // Static / non-treatment pages with priority weights
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: CORE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/treatments`,
      lastModified: CORE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/international-patients`,
      lastModified: CORE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/isight-eye-care-doctors`,
      lastModified: CORE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: CORE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/consult`,
      lastModified: CORE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/awards-eye-surgeon-mumbai`,
      lastModified: CORE_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/eye-quiz`,
      lastModified: CORE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  // Hyper-local clinic location pages
  const clinicLocationPages: MetadataRoute.Sitemap = CLINIC_LOCATION_SLUGS.map((slug) => ({
    url: `${SITE_URL}/${slug}`,
    lastModified: CORE_LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  // Treatment / procedure pages - high priority
  const treatmentPages: MetadataRoute.Sitemap = TREATMENT_SLUGS.map((slug) => ({
    url: `${SITE_URL}/${slug}`,
    lastModified: CORE_LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  // Blog post pages using real dateModified ?? date
  const blogPages: MetadataRoute.Sitemap = getPublishedPosts().map((post) => ({
    url: `${SITE_URL}/post/${post.slug}`,
    lastModified: parseDateSafe(post.dateModified ?? post.date),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...clinicLocationPages, ...treatmentPages, ...blogPages];
}
