import { siteUrl } from "@/lib/site";

// Public pages only. The private journal is intentionally left out.
export default function sitemap() {
  return [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/resume`, changeFrequency: "monthly", priority: 0.9 },
  ];
}
