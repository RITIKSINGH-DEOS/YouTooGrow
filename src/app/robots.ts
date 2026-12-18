import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-config";

const ALLOWED_CRAWLERS = [
  "*",
  "Googlebot",
  "GPTBot",
  "OAI-SearchBot",
  "PerplexityBot",
  "Google-Extended",
  "ClaudeBot",
];

/** Generates /robots.txt allowing search and AI crawlers while protecting API routes. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: ALLOWED_CRAWLERS.map((userAgent) => ({
      userAgent,
      allow: "/",
      disallow: "/api/",
    })),
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
