import { SectionLabel } from "@/components/editorial/section-label";
import type { ExperienceItem } from "@/content/profile";

type ExperienceTimelineProps = {
  experience: ExperienceItem[];
};

export function ExperienceTimeline({ experience }: ExperienceTimelineProps) {
  return (
    <section id="experience" className="editorial-section experience" aria-labelledby="experience-title">
      <SectionLabel index="04">Experience / Process</SectionLabel>
      <div className="section-heading" data-reveal>
        <h2 id="experience-title">How the work is shaped and delivered.</h2>
      </div>

      <div className="experience__list">
        {experience.map((item, index) => (
          <article key={item.title} data-reveal>
            <span className="experience__number">{String(index + 1).padStart(2, "0")}</span>
            <span className="experience__period">{item.period}</span>
            <div className="experience__main">
              <p>{item.company}</p>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
            </div>
            <ul>
              {item.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
