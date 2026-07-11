import { AboutProfile } from "@/components/editorial/about-profile";
import { ContactFooter } from "@/components/editorial/contact-footer";
import { ExperienceTimeline } from "@/components/editorial/experience-timeline";
import { Hero } from "@/components/editorial/hero";
import { LearningArchive } from "@/components/editorial/learning-archive";
import { SelectedWork } from "@/components/editorial/selected-work";
import { experience, projects, skillGroups } from "@/content/profile";

export default function HomePage() {
  return (
    <main id="main-content">
      <Hero />
      <SelectedWork projects={projects} />
      <AboutProfile />
      <LearningArchive skillGroups={skillGroups} compact />
      <ExperienceTimeline experience={experience} />
      <ContactFooter />
    </main>
  );
}
