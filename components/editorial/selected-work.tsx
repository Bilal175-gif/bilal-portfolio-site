import Link from "next/link";

import { ProjectIndex } from "@/components/editorial/project-index";
import { SectionLabel } from "@/components/editorial/section-label";
import type { Project } from "@/content/profile";

type SelectedWorkProps = {
  projects: Project[];
  showHeading?: boolean;
};

export function SelectedWork({ projects, showHeading = true }: SelectedWorkProps) {
  return (
    <section id="projects" className="editorial-section work-section" aria-labelledby="work-title">
      <SectionLabel index="01">Selected work</SectionLabel>
      {showHeading && (
        <div className="section-heading" data-reveal>
          <h2 id="work-title">Built for clarity. Shaped with motion.</h2>
          <p>Four product-focused builds spanning AI, healthcare, operations, and commerce.</p>
        </div>
      )}
      <ProjectIndex projects={projects} />
      <div className="section-outro" data-reveal>
        <span>Project archive</span>
        <Link href="/work">View all work ↗</Link>
      </div>
    </section>
  );
}
