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
  icons: {
    icon: [{ url: "/bilal-shah-portrait.png", type: "image/png" }],
    shortcut: "/bilal-shah-portrait.png",
    apple: "/bilal-shah-portrait.png",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "M Bilal Shah Gillani — Creative Frontend Developer",
    description: profile.tagline,
    siteName: "M Bilal Shah Gillani Portfolio",
    images: [
      {
        url: "/bilal-shah-portrait.png",
        width: 1254,
        height: 1254,
        alt: `Portrait of ${profile.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "M Bilal Shah Gillani — Creative Frontend Developer",
    description: profile.tagline,
    images: ["/bilal-shah-portrait.png"],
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
    image: `${siteUrl}/bilal-shah-portrait.png`,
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
