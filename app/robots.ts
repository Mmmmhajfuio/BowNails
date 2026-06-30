import type { MetadataRoute } from "next"

// TODO: Άλλαξέ το με το πραγματικό domain σου μόλις το αγοράσεις/συνδέσεις.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://bownails.gr"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
