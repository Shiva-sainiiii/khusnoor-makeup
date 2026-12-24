import "./globals.css";
import { studio } from "../lib/data";

export const metadata = { title: studio.name, description: studio.tagline };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
