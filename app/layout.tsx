import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arm & Hammer Roofing | Visalia's A+ Rated Roofer | Free Estimates",
  description:
    "Arm & Hammer Roofing — BBB A+ rated roofing and painting contractor in Visalia, CA serving Tulare County since 2011. Free estimates. Call (559) 667-1634.",
  keywords:
    "roofing contractor Visalia CA, BBB A+ roofer Tulare County, roof repair painting Visalia, Arm Hammer Roofing Ivan Abarca",
  openGraph: {
    title: "Arm & Hammer Roofing | BBB A+ Rated — Visalia, CA",
    description:
      "Licensed roofing & painting contractor serving Tulare County since 2011. BBB A+ rated. Free estimates. Call (559) 667-1634.",
    type: "website",
    locale: "en_US",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RoofingContractor",
  name: "Arm & Hammer Roofing",
  description:
    "Licensed roofing and painting contractor based in Visalia, CA, serving Tulare County since 2011. BBB A+ rated. Free estimates available.",
  url: "https://arm-hammer-roofing.vercel.app",
  telephone: "(559) 667-1634",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1525 S Mooney Blvd STE H",
    addressLocality: "Visalia",
    addressRegion: "CA",
    postalCode: "93277",
    addressCountry: "US",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "07:00",
      closes: "19:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "3",
    bestRating: "5",
  },
  founder: {
    "@type": "Person",
    name: "Ivan Abarca",
  },
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Tulare County, CA",
  },
  sameAs: ["https://www.yelp.com/biz/arm-hammer-roofing-visalia"],
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "BBB A+ Rating",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
