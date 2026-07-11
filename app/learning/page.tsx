import type { Metadata } from "next";

import { ContactFooter } from "@/components/editorial/contact-footer";
import { LearningArchive } from "@/components/editorial/learning-archive";
import { PageIntro } from "@/components/editorial/page-intro";
import { skillGroups } from "@/content/profile";

export const metadata: Metadata = {
  title: "Learning Archive",
  description: "The tools, practices, and frontend disciplines shaping Bilal's work.",
  alternates: { canonical: "/learning" },
};

export default function LearningPage() {
  return (
    <main id="main-content" className="inner-page">
      <PageIntro
        index="03"
        eyebrow="Learning / Capabilities"
        title="Always building the next layer."
        description="A categorized archive of the technologies, interaction disciplines, and delivery practices currently shaping the work."
      />
      <LearningArchive skillGroups={skillGroups} />
      <ContactFooter />
    </main>
  );
}
