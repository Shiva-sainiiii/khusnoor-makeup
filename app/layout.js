import "./globals.css";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://khusnoormakeup.in";

const title = "Bridal & Party Makeup Artist at Home | KhusNoor, Haryana & Delhi NCR";
const description = "KhusNoor: Khushi and Simran do bridal, engagement and party makeup at your home or venue across Haryana and Delhi NCR. Book online. Party makeup from ₹2,000.";
export const metadata = {
  metadataBase: new URL(SITE),
  title, description,
  keywords: ["makeup artist at home", "bridal makeup Haryana", "bridal makeup artist Delhi NCR", "party makeup at home", "engagement makeup", "KhusNoor makeup"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: "KhusNoor", locale: "en_IN", title, description, images: ["/og.jpg"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
  robots: { index: true, follow: true },
};
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('kn-theme')==='dark')document.documentElement.setAttribute('data-theme','dark')}catch(e){}" }} />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Figtree:wght@400;500;600&display=swap" />
      </head>
      <body suppressHydrationWarning>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ProfessionalService", name: "KhusNoor Makeup & Beauty Studio", url: SITE, telephone: "+918398035918", description, image: SITE + "/og.jpg", logo: SITE + "/logo-mark.png", priceRange: "₹2,000 - ₹25,000", areaServed: ["Haryana", "Delhi NCR"], sameAs: ["https://instagram.com/khusnoor_makeup"] }) }} /></body>
    </html>
  );
}
