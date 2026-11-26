import type { Metadata, Viewport } from "next";
import { Anton, Instrument_Serif, Hanken_Grotesk } from "next/font/google";
import { business } from "@/data/business";
import { img } from "@/lib/images";
import { Providers } from "@/components/Providers";
import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin", "latin-ext"], variable: "--font-anton", display: "swap" });
const instrument = Instrument_Serif({ weight: "400", style: ["normal", "italic"], subsets: ["latin", "latin-ext"], variable: "--font-instrument", display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-hanken", display: "swap" });

const title = "Mammita Pizzeria — Italijanska pizza na drva | Beograd";
const description =
  "Mammita Pizzeria u Starom Košutnjaku: italijanska pizza i panini iz peći na drva, aperol i doručak u mirnom, zelenom delu grada. Otvoreno svakog dana od 09 do 23h.";

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "sr_RS",
    siteName: business.name,
    images: [{ url: img.terasaPizza.src, width: img.terasaPizza.width, height: img.terasaPizza.height, alt: "Pizza Mortadela con Pistacchio na stolu u bašti" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [img.terasaPizza.src] },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#171310" };

// Strukturirani podaci — samo verifikovane informacije iz data/business.ts
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: business.name,
  servesCuisine: ["Italian", "Pizza"],
  telephone: business.phone.e164,
  url: business.siteUrl,
  image: `${business.siteUrl}${img.mortadela.src}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address.street,
    addressLocality: business.address.city,
    postalCode: business.address.postalCode,
    addressCountry: business.address.country,
  },
  openingHours: business.hours.schema,
  acceptsReservations: true,
  sameAs: [business.instagram.url],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sr-Latn" className={`${anton.variable} ${instrument.variable} ${hanken.variable}`}>
      <body className="grain">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
