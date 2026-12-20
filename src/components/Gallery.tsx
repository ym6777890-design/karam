import { useMemo, useState } from "react";
import {
  categories,
  siteConfig,
  type GalleryCategory,
  type PortfolioProject,
} from "../data/portfolio";
import Artwork from "./Artwork";

interface GalleryProps {
  projects: PortfolioProject[];
  onSelect: (project: PortfolioProject, visibleProjects: PortfolioProject[]) => void;
}

export default function Gallery({ projects, onSelect }: GalleryProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("الكل");
  const visibleProjects = useMemo(
    () =>
      activeCategory === "الكل"
        ? projects
        : projects.filter((project) => project.category === activeCategory),
    [activeCategory, projects],
  );

  return (
    <section className="gallery section-wrap page-gutter reveal" id="work" aria-labelledby="work-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">من خلف الكاميرا</p>
          <h2 id="work-title">{siteConfig.galleryTitle}</h2>
        </div>
        <p className="section-heading__aside">{siteConfig.galleryDescription}</p>
      </div>
      <div className="gallery__toolbar">
        <div className="filter-list" role="group" aria-label="تصفية الصور حسب التصنيف">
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
          {String(visibleProjects.length).padStart(2, "0")} صور
        </span>
      </div>
      <div className="gallery-grid" aria-live="polite">
        {visibleProjects.map((project, index) => (
          <button
            aria-label={`عرض ${project.title} — ${project.category}`}
            className={`project-card project-card--${index % 5}`}
            key={project.id}
            onClick={() => onSelect(project, visibleProjects)}
            type="button"
          >
            <Artwork project={project} className="project-card__image" />
            <span className="project-card__veil" aria-hidden="true" />
            <span className="project-card__meta">
              <span className="project-card__title">{project.title}</span>
              <span className="project-card__category">{project.category}</span>
            </span>
            <span className="project-card__open" aria-hidden="true">↗</span>
          </button>
        ))}
      </div>
      <p className="gallery__footnote">
        افتح أي صورة لمشاهدتها بالحجم الكامل. تتوفر نماذج المطاعم والكافيهات والمتاجر عند الطلب أو عبر إنستجرام.
      </p>
    </section>
  );
}
