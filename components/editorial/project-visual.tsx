import Image from "next/image";

import type { Project } from "@/content/profile";

type ProjectVisualProps = {
  project: Project;
  index: number;
  compact?: boolean;
};

export function ProjectVisual({ project, index, compact = false }: ProjectVisualProps) {
  if (project.image) {
    return (
      <div
        className={`project-visual project-visual--image ${compact ? "project-visual--compact" : ""}`}
        aria-hidden="true"
      >
        <Image
          src={project.image}
          alt={project.imageAlt ?? ""}
          fill
          sizes={compact ? "(max-width: 767px) 100vw, 29rem" : "94vw"}
          className="project-visual__image"
        />
        <div className="project-visual__image-shade" />
        <div className="project-visual__topline">
          <span>{project.category}</span>
          <span>{String(index + 1).padStart(2, "0")}</span>
        </div>
        <div className="project-visual__stack">{project.stack.join(" / ")}</div>
      </div>
    );
  }

  return (
    <div className={`project-visual ${compact ? "project-visual--compact" : ""}`} aria-hidden="true">
      <div className="project-visual__topline">
        <span>{project.category}</span>
        <span>{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="project-visual__word">{project.title.split(" ")[0]}</div>
      <div className="project-visual__panels">
        {project.preview.map((item, itemIndex) => (
          <span key={item} data-active={itemIndex === 1}>
            {item}
          </span>
        ))}
      </div>
      <div className="project-visual__stack">{project.stack.join(" / ")}</div>
    </div>
  );
}
