import { useMemo, useState } from "react";
import {
  categories,
  type GalleryCategory,
  type PortfolioProject,
} from "../data/portfolio";
import Artwork from "./Artwork";

interface GalleryProps {
  projects: PortfolioProject[];
  onSelect: (project: PortfolioProject, visibleProjects: PortfolioProject[]) => void;
}

export default function Gallery({ projects, onSelect }: GalleryProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const visibleProjects = useMemo(
    () =>
      activeCategory === "All"
        ? projects
        : projects.filter((project) => project.category === activeCategory),
    [activeCategory, projects],
  );

  return (
    <section className="gallery section-wrap page-gutter" id="work" aria-labelledby="work-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">A selection of visual studies</p>
          <h2 id="work-title">Selected work<span className="accent-dot">.</span></h2>
        </div>
        <p className="section-heading__aside">2024 — 2025<br />Eight placeholder studies</p>
      </div>
      <div className="gallery__toolbar">
        <div className="filter-list" role="group" aria-label="Filter projects by category">
          {categories.map((category) => (
            <button
              aria-pressed={activeCategory === category}
              className={`filter-button${activeCategory === category ? " is-active" : ""}`}
              key={category}
              onClick={() => setActiveCategory(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>
        <span className="gallery__count" aria-live="polite">
          {String(visibleProjects.length).padStart(2, "0")} frames
        </span>
      </div>

      <div className="gallery-grid" aria-live="polite">
        {visibleProjects.map((project, index) => (
          <button
            aria-label={`Open ${project.title}, ${project.category}, ${project.year}. Placeholder artwork.`}
            className={`project-card project-card--${project.scale}`}
            key={project.id}
            onClick={() => onSelect(project, visibleProjects)}
            style={{ "--order": index } as React.CSSProperties}
            type="button"
          >
            <Artwork project={project} className="project-card__artwork" />
            <span className="project-card__meta">
              <span className="project-card__title">{project.title}</span>
              <span className="project-card__category">{project.category} · {project.year}</span>
            </span>
            <span className="project-card__open" aria-hidden="true">↗</span>
          </button>
        ))}
      </div>
      {visibleProjects.length === 0 && (
        <p className="gallery__empty">No work in this category yet.</p>
      )}
    </section>
  );
}
