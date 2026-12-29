import "./globals.css";

import { SITE, schema } from "../lib/business";

const title = "Bridal Makeup Artist at Home, Haryana & Delhi NCR | KhusNoor";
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
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('kn-theme')==='dark')document.documentElement.setAttribute('data-theme','dark')}catch(e){}" }} />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Figtree:wght@400;500;600&display=swap" />
      </head>
      <body suppressHydrationWarning>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema()) }} /></body>
    </html>
  );
}
