import { useCallback, useEffect, useRef, useState } from "react";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Gear from "./components/Gear";
import Hero from "./components/Hero";
import Lightbox from "./components/Lightbox";
import Navbar from "./components/Navbar";
import Reasons from "./components/Reasons";
import Services from "./components/Services";
import { portfolioProjects, type PortfolioProject } from "./data/portfolio";

export default function App() {
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const [lightboxProjects, setLightboxProjects] = useState(portfolioProjects);
  const lightboxTrigger = useRef<HTMLElement | null>(null);

  const closeLightbox = useCallback(() => setActiveProject(null), []);
  const openLightbox = useCallback(
    (project: PortfolioProject, visibleProjects: PortfolioProject[]) => {
      lightboxTrigger.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setLightboxProjects(visibleProjects);
      setActiveProject(project);
    },
    [],
  );

  useEffect(() => {
    if (!activeProject && lightboxTrigger.current) {
      lightboxTrigger.current.focus();
      lightboxTrigger.current = null;
    }
  }, [activeProject]);

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">انتقل إلى المحتوى</a>
      <Navbar />
      <main id="main-content">
        <Hero feature={portfolioProjects[1]} />
        <About />
        <Gallery projects={portfolioProjects} onSelect={openLightbox} />
        <Services />
        <Gear />
        <Reasons />
        <Contact />
      </main>
      <Footer />
      {activeProject && (
        <Lightbox
          activeProject={activeProject}
          onChange={setActiveProject}
          onClose={closeLightbox}
          projects={lightboxProjects}
        />
      )}
    </>
  );
}
