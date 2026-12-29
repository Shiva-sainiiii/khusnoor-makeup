// Change prices here too when content/pricing.html or skin.html changes.
export const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://khusnoormakeup.in";
const groups = {
  "Bridal and engagement": [["Engagement makeup", 8000], ["Classic bridal with pre-bridal", 15000], ["Premium bridal with pre-bridal", 21000], ["Royal signature bridal", 25000]],
  "Party makeup": [["Classic party makeup", 2000], ["Basic glam makeup", 3000], ["Premium party makeup", 4000], ["Luxury party makeup", 5000]],
  "Skin and beauty at home (festival offer)": [["Fresh cleanse", 999], ["Soft skin", 1499], ["Brighter you", 1999], ["Pamper", 2499]],
};
const about = "KhusNoor is a home-service makeup artist team, Khushi and Simran, doing bridal, engagement and party makeup, hair styling and beauty services at the client's home or venue across Haryana and Delhi NCR. There is no salon; booking is online.";

export const schema = () => ({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": SITE + "/#website", url: SITE, name: "KhusNoor", inLanguage: "en-IN", publisher: { "@id": SITE + "/#business" } },
    {
      "@type": "LocalBusiness", "@id": SITE + "/#business", name: "KhusNoor Makeup & Beauty Studio", alternateName: "KhusNoor", url: SITE, description: about,
      telephone: "+918398035918", logo: SITE + "/logo-mark.png", image: SITE + "/og.jpg", priceRange: "₹999 - ₹25,000",
      areaServed: [{ "@type": "State", name: "Haryana" }, { "@type": "AdministrativeArea", name: "Delhi NCR" }],
      member: ["Khushi", "Simran"].map((name) => ({ "@type": "Person", name, jobTitle: "Makeup artist" })),
      sameAs: ["https://instagram.com/khusnoor_makeup"],
      hasOfferCatalog: { "@type": "OfferCatalog", name: "Makeup and beauty packages", itemListElement: Object.entries(groups).map(([group, list]) => ({ "@type": "OfferCatalog", name: group, itemListElement: list.map(([name, price]) => ({ "@type": "Offer", price, priceCurrency: "INR", itemOffered: { "@type": "Service", name } })) })) },
    },
  ],
});

export const llms = () => `# KhusNoor

> ${about}

- Website: ${SITE}
- Call or WhatsApp: +91 83980 35918
- Instagram: https://instagram.com/khusnoor_makeup

${Object.entries(groups).map(([g, list]) => `## ${g}\n${list.map(([n, p]) => `- ${n}: INR ${p}`).join("\n")}`).join("\n\n")}

Travel charges are extra and shared at booking.
`;
