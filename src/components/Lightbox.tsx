import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { PortfolioProject } from "../data/portfolio";

interface LightboxProps {
  projects: PortfolioProject[];
  activeProject: PortfolioProject;
  onClose: () => void;
  onChange: (project: PortfolioProject) => void;
}

export default function Lightbox({
  projects,
  activeProject,
  onClose,
  onChange,
}: LightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const activeIndex = projects.findIndex((project) => project.id === activeProject.id);

  const showPrevious = () =>
    onChange(projects[(activeIndex - 1 + projects.length) % projects.length]);
  const showNext = () => onChange(projects[(activeIndex + 1) % projects.length]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        showNext();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showPrevious();
      } else if (event.key === "Tab") {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const controls = Array.from(dialog.querySelectorAll<HTMLElement>("button:not([disabled])"));
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, onChange, onClose, projects]);

  return createPortal(
    <div
      className="lightbox"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        aria-label={`عرض صورة ${activeProject.title}`}
        aria-modal="true"
        className="lightbox__dialog"
        ref={dialogRef}
        role="dialog"
        tabIndex={-1}
      >
        <div className="lightbox__topline">
          <span>معرض الصور <span aria-hidden="true">/</span> {String(activeIndex + 1).padStart(2, "0")} من {String(projects.length).padStart(2, "0")}</span>
          <button
            aria-label="إغلاق الصورة"
            className="icon-button lightbox__close"
            onClick={onClose}
            ref={closeButtonRef}
            type="button"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <img
          alt={activeProject.alt}
          className="lightbox__image"
          decoding="async"
          height="1394"
          src={activeProject.image}
          width="1125"
        />
        <div className="lightbox__details">
          <div>
            <p className="eyebrow">{activeProject.category}</p>
            <h2>{activeProject.title}</h2>
            <p>{activeProject.description}</p>
          </div>
          <div className="lightbox__controls">
            <button className="icon-button" onClick={showPrevious} type="button" aria-label="الصورة السابقة">
              <span aria-hidden="true">→</span>
            </button>
            <button className="icon-button" onClick={showNext} type="button" aria-label="الصورة التالية">
              <span aria-hidden="true">←</span>
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
