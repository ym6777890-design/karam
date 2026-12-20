import { siteConfig } from "../data/portfolio";

export default function About() {
  return (
    <section className="about section-wrap page-gutter" id="about" aria-labelledby="about-title">
      <div className="about__visual" aria-hidden="true">
        <span className="about__ring about__ring--outer" />
        <span className="about__ring about__ring--inner" />
        <span className="about__sun" />
        <span className="about__horizon" />
        <span className="about__visual-label">A study in attention</span>
      </div>
      <div className="about__copy">
        <p className="eyebrow">The point of view</p>
        <h2 id="about-title">{siteConfig.aboutTitle}</h2>
        <p>{siteConfig.aboutCopy}</p>
        <p>{siteConfig.aboutDetail}</p>
        <a className="text-link" href="#contact">
          Start a conversation <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
