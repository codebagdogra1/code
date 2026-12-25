import type { Metadata } from "next";
import { Archivo, Hind, Hind_Siliguri, Inter, JetBrains_Mono } from "next/font/google";
import { siteUrl } from "@/lib/seo";
import "./globals.css";

// One root layout for the whole app. The public site (`.site` world), the admin
// Records Office (`.ro` world) and the receipts all hang off this <html>/<body>;
// each world scopes its own tokens in globals.css so they never bleed.

// Hind Siliguri — the public site's voice. Drawn for Bengali and Latin as one
// family, and named after the city next door.
const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

// Hind — the matching Devanagari, for the Hindi paragraphs. Fetched only on
// pages that contain Hindi.
const hind = Hind({ variable: "--font-hind", subsets: ["devanagari"], weight: ["400", "600", "700"], display: "swap", preload: false });

// The faces below belong to the admin area and receipts. They are not preloaded,
// so public visitors never download them.
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap", preload: false });

// Archivo — the admin Records Office voice (label plates, headings, body).
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], display: "swap", preload: false });

// JetBrains Mono — rupee figures and receipt numbers in admin.
const jetBrainsMono = JetBrains_Mono({ variable: "--font-mono-code", subsets: ["latin"], display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "CODE — Computer & Digital Excellence, Bagdogra",
    template: "%s | CODE Bagdogra",
  },
  description:
    "Computer training centre in Bagdogra, Siliguri (West Bengal). CCA, DCA, ADCA, web design, ecommerce, digital marketing and AI prompt engineering courses with monthly fee plans.",
  applicationName: "CODE Bagdogra",
  // Share images come from app/opengraph-image.tsx and app/twitter-image.tsx.
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "CODE — Computer & Digital Excellence",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  // Search Console / Bing Webmaster HTML-tag verification. Tokens are public
  // (they ship in the HTML), so the Google one is committed as a default; an
  // env var still overrides it if the property is ever re-verified.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "yIlToXxRU7xJTgpVL6Z5Kd2NV7A50thqxmupcdIj75M",
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } }
      : {}),
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      className={`${hindSiliguri.variable} ${hind.variable} ${inter.variable} ${archivo.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
