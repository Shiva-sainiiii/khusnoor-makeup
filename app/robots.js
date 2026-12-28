export const dynamic = "force-static";
export default function robots() {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: (process.env.NEXT_PUBLIC_SITE_URL || "https://khusnoormakeup.in") + "/sitemap.xml" };
}
