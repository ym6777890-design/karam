import { services, siteConfig } from "../data/portfolio";

export default function Services() {
  return (
    <section className="services section-wrap page-gutter reveal" id="services" aria-labelledby="services-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">خدمات التصوير</p>
          <h2 id="services-title">{siteConfig.servicesTitle}</h2>
        </div>
        <a className="text-link services__link" href="#contact">ناقش فكرة مشروعك <span aria-hidden="true">←</span></a>
      </div>
      <div className="services-list">
        {services.map((service) => (
          <article className="service-row" key={service.number}>
            <span className="service-row__number">{service.number}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <a href="#contact" aria-label={`استفسر عن ${service.title}`}>
              <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
