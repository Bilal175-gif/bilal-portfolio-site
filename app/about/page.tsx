import type { Metadata } from "next";

import { AboutProfile } from "@/components/editorial/about-profile";
import { ContactFooter } from "@/components/editorial/contact-footer";
import { ExperienceTimeline } from "@/components/editorial/experience-timeline";
import { PageIntro } from "@/components/editorial/page-intro";
import { experience, profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "About",
  description: `About ${profile.name}, ${profile.role}.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main id="main-content" className="inner-page">
      <PageIntro
        index="02"
        eyebrow="About / Experience"
        title="Craft, systems, and motion in balance."
        description={profile.tagline}
      />
      <AboutProfile full />
      <ExperienceTimeline experience={experience} />
      <ContactFooter />
    </main>
  );
}
