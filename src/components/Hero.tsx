import Artwork from "./Artwork";
import { siteConfig, type PortfolioProject } from "../data/portfolio";

interface HeroProps {
  feature: PortfolioProject;
}

export default function Hero({ feature }: HeroProps) {
  return (
    <section className="hero page-gutter" aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="eyebrow"><span className="eyebrow__mark" />{siteConfig.profession}</p>
        <h1 id="hero-title">{siteConfig.heroTitle}</h1>
        <p className="hero__description">{siteConfig.heroDescription}</p>
        <div className="hero__actions">
          <a className="button button--olive" href="#work">
            استعرض الأعمال <span aria-hidden="true">←</span>
          </a>
          <a className="button button--quiet" href={siteConfig.whatsappHref} target="_blank" rel="noreferrer">
            تواصل عبر واتساب <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p className="hero__caption">صورة تتذكرها، لأنها شعرت بشيء.</p>
      </div>
      <div className="hero__visual">
        <Artwork
          className="hero__image"
          fetchPriority="high"
          loading="eager"
          project={feature}
        />
        <div className="hero__image-card">
          <span>من أرشيف البورتريه</span>
          <span aria-hidden="true">✳</span>
        </div>
        <span className="hero__side-label" aria-hidden="true">صورة · حكاية · أثر</span>
      </div>
      <a className="hero__scroll" href="#about" aria-label="اكتشف المزيد">
        <span>اكتشف الحكاية</span><span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}
