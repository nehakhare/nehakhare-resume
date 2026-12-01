import { siteUrl } from "@/lib/site";

// /journal is deliberately not listed under "disallow": it carries a noindex
// tag, and search engines can only see that tag if they are allowed to fetch it.
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
