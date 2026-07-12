import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ContactFooter } from "@/components/editorial/contact-footer";
import { ProjectVisual } from "@/components/editorial/project-visual";
import { projects } from "@/content/profile";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: project.image ? { images: [{ url: project.image, alt: project.imageAlt }] } : undefined,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const project = projects[projectIndex];

  if (!project) notFound();

  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <main id="main-content" className="project-page inner-page">
      <header className="project-hero">
        <div className="project-hero__meta" data-hero-meta>
          <span>{String(projectIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
          <span>{project.category}</span>
        </div>
        <h1 data-hero-meta>{project.title}</h1>
        <div className="project-hero__stack" data-hero-meta>
          {project.stack.map((item) => <span key={item}>{item}</span>)}
        </div>
      </header>

      <div className="project-page__visual" data-reveal>
        <ProjectVisual project={project} index={projectIndex} />
      </div>

      <section className="project-story" aria-label={`${project.title} overview`}>
        <div className="project-story__label" data-reveal>Overview</div>
        <p className="project-story__lead" data-reveal>{project.description}</p>

        <div className="project-story__facts" data-reveal>
          <div>
            <span>Discipline</span>
            <strong>{project.category}</strong>
          </div>
          <div>
            <span>Technology</span>
            <strong>{project.stack.join(" / ")}</strong>
          </div>
        </div>

        {project.liveUrl && (
          <a
            className="project-story__live-link"
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            data-reveal
          >
            <span>Live product</span>
            <strong>Visit launchmind.app</strong>
            <span aria-hidden="true">↗</span>
          </a>
        )}

        <div className="project-story__focus" data-reveal>
          <span>Functional focus</span>
          <ol>
            {project.highlights.map((highlight, index) => (
              <li key={highlight}><span>{String(index + 1).padStart(2, "0")}</span>{highlight}</li>
            ))}
          </ol>
        </div>
      </section>

      <Link href={`/work/${nextProject.slug}`} className="next-project" data-reveal>
        <span>Next project</span>
        <strong>{nextProject.title}</strong>
        <span aria-hidden="true">↗</span>
      </Link>

      <ContactFooter />
    </main>
  );
}
