export const dynamic = "force-static";
export default function sitemap() {
  return [{ url: process.env.NEXT_PUBLIC_SITE_URL || "https://khusnoormakeup.in" }];
}
