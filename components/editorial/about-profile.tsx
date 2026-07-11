import Image from "next/image";

import portrait from "@/src/assets/imp.jpeg";
import { SectionLabel } from "@/components/editorial/section-label";
import { profile } from "@/content/profile";

type AboutProfileProps = {
  full?: boolean;
};

export function AboutProfile({ full = false }: AboutProfileProps) {
  return (
    <section id="about" className="editorial-section about-profile" aria-labelledby="about-title">
      <SectionLabel index="02">About / Approach</SectionLabel>

      <div className="about-profile__lead" data-reveal>
        <h2 id="about-title">Interfaces where detail carries real weight.</h2>
        <span className="about-profile__location">{profile.location} — Remote</span>
      </div>

      <div className="about-profile__body">
        <figure className="portrait" data-reveal>
          <Image
            src={portrait}
            alt={`Portrait of ${profile.name}`}
            fill
            sizes="(max-width: 767px) 100vw, 42vw"
            className="portrait__image"
            priority={false}
          />
          <figcaption>{profile.name} / Creative frontend developer</figcaption>
        </figure>

        <div className="about-profile__copy" data-reveal>
          {profile.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          <dl className="facts-list">
            {profile.quickFacts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {full && (
        <div className="principles-list">
          {profile.principles.map((principle, index) => (
            <article key={principle.title} data-reveal>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
