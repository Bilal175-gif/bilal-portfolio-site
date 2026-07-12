import type { Metadata } from "next";

import { ContactFooter } from "@/components/editorial/contact-footer";
import { PageIntro } from "@/components/editorial/page-intro";
import { SelectedWork } from "@/components/editorial/selected-work";
import { projects } from "@/content/profile";

export const metadata: Metadata = {
  title: "Selected Work",
  description: "Selected frontend and product engineering work by M Bilal Shah Gillani.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <main id="main-content" className="inner-page">
      <PageIntro
        index="01"
        eyebrow="Selected work"
        title="Product builds with a clear point of view."
        description="An editorial index of AI, healthcare, operations, and commerce projects built across modern frontend stacks."
      />
      <SelectedWork projects={projects} />
      <ContactFooter />
    </main>
  );
}
