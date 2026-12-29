import { SITE } from "../lib/business";
export default function robots() {
  return { rules: { userAgent: "*", allow: ["/", "/api/gallery"], disallow: "/api/" }, sitemap: SITE + "/sitemap.xml" };
}
