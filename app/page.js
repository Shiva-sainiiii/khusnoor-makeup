import fs from "fs";
import path from "path";
import Script from "next/script";

const read = (name) =>
  fs.readFileSync(path.join(process.cwd(), "content", `${name}.html`), "utf8");

const sections = ["hero", "services", "beforeafter", "film", "work", "pricing", "skin", "about", "reviews", "visit", "faq", "book"];

// display: contents keeps the original layout (sticky header, fixed buttons)
const Html = ({ html }) => (
  <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: html }} />
);

const plain = (s) => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&");
const faqLd = () => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [...read("faq").matchAll(/<summary>(.*?)<\/summary>\s*<p>(.*?)<\/p>/g)].map((m) => ({ "@type": "Question", name: plain(m[1]), acceptedAnswer: { "@type": "Answer", text: plain(m[2]) } })),
});

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd()) }} />
      <Html html={read("header")} />
      <main id="top" dangerouslySetInnerHTML={{ __html: sections.map(read).join("\n") }} />
      <Html html={read("footer")} />
      <Html html={read("widgets")} />
      <Script src="/site.js" strategy="afterInteractive" />
    </>
  );
}
