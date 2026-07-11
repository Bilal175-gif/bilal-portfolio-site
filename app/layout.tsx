import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { MotionController } from "@/components/editorial/motion-controller";
import { SiteHeader } from "@/components/editorial/site-header";
import { navigation, profile } from "@/content/profile";

import "./globals.css";

const siteUrl = "https://bilal-portfolio-site.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "M Bilal Shah Gillani — Creative Frontend Developer",
    template: "%s — M Bilal Shah Gillani",
  },
  description: profile.tagline,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "M Bilal Shah Gillani — Creative Frontend Developer",
    description: profile.tagline,
    siteName: "M Bilal Shah Gillani Portfolio",
  },
  twitter: {
    card: "summary",
    title: "M Bilal Shah Gillani — Creative Frontend Developer",
    description: profile.tagline,
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: siteUrl,
    sameAs: [profile.linkedin],
    address: {
      "@type": "PostalAddress",
      addressCountry: profile.location,
    },
  };

  return (
    <html lang="en">
      <body>
        <SiteHeader navigation={navigation} name={profile.name} linkedin={profile.linkedin} />
        <MotionController />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
