import { SectionLabel } from "@/components/editorial/section-label";
import type { SkillGroup } from "@/content/profile";

type LearningArchiveProps = {
  skillGroups: SkillGroup[];
  compact?: boolean;
};

export function LearningArchive({ skillGroups, compact = false }: LearningArchiveProps) {
  return (
    <section id="skills" className="editorial-section learning-archive" aria-labelledby="learning-title">
      <SectionLabel index="03">Learning / Capabilities</SectionLabel>
      <div className="section-heading" data-reveal>
        <h2 id="learning-title">A working archive of tools and disciplines.</h2>
        <p>No percentages. Just the systems, subjects, and practices shaping the work.</p>
      </div>

      <div className="learning-archive__list">
        {skillGroups.map((group, index) => (
          <article key={group.title} data-reveal>
            <div className="learning-archive__index">{String(index + 1).padStart(2, "0")}</div>
            <div>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
            </div>
            <ul>
              {group.skills.slice(0, compact ? 3 : undefined).map((skill) => (
                <li key={skill.name}>{skill.name}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
