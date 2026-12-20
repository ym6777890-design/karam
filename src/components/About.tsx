import { siteConfig } from "../data/portfolio";

export default function About() {
  return (
    <section className="about section-wrap page-gutter reveal" id="about" aria-labelledby="about-title">
      <div className="about__portrait-wrap">
        <img
          alt={`صورة شخصية للمصور ${siteConfig.name}`}
          className="about__portrait"
          decoding="async"
          height="1024"
          loading="lazy"
          src={siteConfig.profileImage}
          width="768"
        />
        <span className="about__portrait-caption">خلف كل صورة، عين تبحث عن الحكاية.</span>
        <span className="about__portrait-index" aria-hidden="true">م.ك</span>
      </div>
      <div className="about__copy">
        <p className="eyebrow">من أنا</p>
        <h2 id="about-title">{siteConfig.aboutTitle}</h2>
        <p>{siteConfig.aboutCopy}</p>
        <p>{siteConfig.aboutDetail}</p>
        <a className="text-link" href="#contact">لنتحدث عن مشروعك <span aria-hidden="true">←</span></a>
      </div>
    </section>
  );
}
