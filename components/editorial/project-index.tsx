"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { ProjectVisual } from "@/components/editorial/project-visual";
import type { Project } from "@/content/profile";

type ProjectIndexProps = {
  projects: Project[];
  limit?: number;
};

export function ProjectIndex({ projects, limit }: ProjectIndexProps) {
  const visibleProjects = typeof limit === "number" ? projects.slice(0, limit) : projects;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const movePreview = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!window.matchMedia("(pointer: fine)").matches || !previewRef.current) return;
    pointerRef.current = { x: event.clientX, y: event.clientY };

    if (frameRef.current) return;
    frameRef.current = requestAnimationFrame(() => {
      const previewWidth = Math.min(window.innerWidth * 0.27, 464);
      const x = Math.min(pointerRef.current.x + 28, window.innerWidth - previewWidth - 20);
      const y = Math.max(150, Math.min(pointerRef.current.y, window.innerHeight - 150));
      previewRef.current?.style.setProperty("--preview-x", `${x}px`);
      previewRef.current?.style.setProperty("--preview-y", `${y}px`);
      frameRef.current = null;
    });
  };

  return (
    <div
      className="project-index"
      data-active={activeIndex !== null}
      onPointerMove={movePreview}
      onPointerLeave={() => setActiveIndex(null)}
    >
      <div className="project-index__head" aria-hidden="true">
        <span>No.</span>
        <span>Project</span>
        <span>Discipline</span>
        <span>Technology</span>
      </div>

      <div className="project-index__rows">
        {visibleProjects.map((project, index) => (
          <article
            className="project-row"
            data-muted={activeIndex !== null && activeIndex !== index}
            data-active={activeIndex === index}
            key={project.slug}
            onPointerEnter={() => setActiveIndex(index)}
            onFocusCapture={() => setActiveIndex(index)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setActiveIndex(null);
            }}
          >
            <Link href={`/work/${project.slug}`} aria-label={`View ${project.title} project`}>
              <span className="project-row__index">{String(index + 1).padStart(2, "0")}</span>
              <span className="project-row__title">{project.title}</span>
              <span className="project-row__category">{project.category}</span>
              <span className="project-row__stack">{project.stack.join(" · ")}</span>
              <span className="project-row__arrow" aria-hidden="true">↗</span>
            </Link>
            <div className="project-row__mobile-visual">
              <ProjectVisual project={project} index={index} compact />
            </div>
          </article>
        ))}
      </div>

      <div ref={previewRef} className="project-index__preview" aria-hidden="true" data-visible={activeIndex !== null}>
        {visibleProjects.map((project, index) => (
          <div key={project.slug} data-visible={activeIndex === index}>
            <ProjectVisual project={project} index={index} compact />
          </div>
        ))}
      </div>
    </div>
  );
}
