import type { Metadata } from "next";

import { ContactFooter } from "@/components/editorial/contact-footer";
import { PageIntro } from "@/components/editorial/page-intro";
import { contact } from "@/content/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: contact.description,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main id="main-content" className="inner-page">
      <PageIntro
        index="05"
        eyebrow="Contact"
        title="A sharp first step toward the next build."
        description={contact.description}
      />
      <ContactFooter fullHeight />
    </main>
  );
}
