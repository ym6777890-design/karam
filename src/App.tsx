import { useCallback, useEffect, useRef, useState } from "react";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Hero from "./components/Hero";
import Lightbox from "./components/Lightbox";
import Navbar from "./components/Navbar";
import { portfolioProjects, type PortfolioProject } from "./data/portfolio";

export default function App() {
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const [lightboxProjects, setLightboxProjects] = useState(portfolioProjects);
  const feature = portfolioProjects[0];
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

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content">
        <Hero feature={feature} />
        <Gallery projects={portfolioProjects} onSelect={openLightbox} />
        <About />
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
