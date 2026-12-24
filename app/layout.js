import "./globals.css";

export const metadata = { metadataBase: new URL("https://khusnoor-makeup.vercel.app"), alternates: { canonical: "/" }, openGraph: { type: "website", url: "/", images: ["/og.jpg"] }, title: "KhusNoor Makeup & Beauty Studio | Bridal & Party Makeup, Haryana & Delhi NCR", description: "KhusNoor Makeup & Beauty Studio by Khushi and Simran. Bridal and party makeup in Haryana and Delhi NCR." };
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('kn-theme')==='light')document.documentElement.removeAttribute('data-theme')}catch(e){}" }} />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Figtree:wght@400;500;600&display=swap" />
      </head>
      <body suppressHydrationWarning>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ProfessionalService", name: "KhusNoor Makeup & Beauty Studio", url: "https://khusnoor-makeup.vercel.app", telephone: "+918398035918", areaServed: ["Haryana", "Delhi NCR"], sameAs: ["https://instagram.com/khusnoor_makeup"] }) }} /></body>
    </html>
  );
}
