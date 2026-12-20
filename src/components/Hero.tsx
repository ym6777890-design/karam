import type { PortfolioProject } from "../data/portfolio";
import { siteConfig } from "../data/portfolio";
import Artwork from "./Artwork";

interface HeroProps {
  feature: PortfolioProject;
}

export default function Hero({ feature }: HeroProps) {
  return (
    <section className="hero page-gutter" id="top" aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="eyebrow">
          <span className="eyebrow__dot" aria-hidden="true" />
          {siteConfig.heroNote}
        </p>
        <h1 id="hero-title">{siteConfig.heroTitle}</h1>
        <p className="hero__description">{siteConfig.heroDescription}</p>
        <a className="text-link hero__link" href="#work">
          Explore the archive <span aria-hidden="true">↓</span>
        </a>
        <p className="hero__edition">Independent image-making / 2024—25</p>
      </div>
      <div className="hero__visual">
        <div className="hero__visual-note">
          <span>Featured study</span>
          <span>№ 01 / 08</span>
        </div>
        <Artwork project={feature} className="hero__artwork" />
        <div className="hero__visual-caption">
          <span>{feature.title}</span>
          <span>{feature.year}</span>
        </div>
        <span className="hero__orbit" aria-hidden="true" />
      </div>
      <a className="hero__scroll" href="#work" aria-label="Scroll to selected work">
        <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}
