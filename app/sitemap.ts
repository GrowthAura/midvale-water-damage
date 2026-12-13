import type { MetadataRoute } from "next";
import { SITE } from "@/lib/content";
import { DOC_PAGES } from "@/components/doc-page";

// Date-only lastmod (YYYY-MM-DD), real change dates — never a time,
// never invented. 2026-12-13 owner content update touched every
// remaining page (homepage edits, 16 service rewrites, 2 location
// rewrites, contact/about/guide/resource edits, 2 merges + 1 removal),
// so all 25 sitemap URLs carry 2026-12-13. Flagged for the owner's
// veto in the update report.
const LASTMOD = "2026-12-13";

// The 3 noindex legal pages are NOT in the sitemap (owner order
// 2026-11-17 ~13:40 PKT): they are noindex by design, so listing them
// would waste crawl budget. 25 locs remain (28 pages - 3 legal).
const EXCLUDED_FROM_SITEMAP = new Set([
  "/privacy-policy",
  "/terms-of-use",
  "/disclaimer",
]);

export default function sitemap(): MetadataRoute.Sitemap {
  return DOC_PAGES.filter((page) => !EXCLUDED_FROM_SITEMAP.has(page.route)).map((page) => ({
    url: `${SITE.base}${page.route === "/" ? "/" : page.route}`,
    // NOTE: the field is `lastModified` — the earlier `lastmod` key was
    // silently dropped by Next and the built sitemap had NO lastmod at all
    // (caught by the hero-az extras check, 2026-11-10).
    lastModified: LASTMOD,
  }));
}
