import type { MetadataRoute } from "next"

// TODO: Άλλαξέ το με το πραγματικό domain σου μόλις το αγοράσεις/συνδέσεις.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://bownails.gr"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/reservations`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ]
}
