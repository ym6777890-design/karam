import { reasons, siteConfig } from "../data/portfolio";

export default function Reasons() {
  return (
    <section className="reasons section-wrap page-gutter reveal" aria-labelledby="reasons-title">
      <div className="reasons__heading">
        <p className="eyebrow">ما الذي يصنع الفرق؟</p>
        <h2 id="reasons-title">{siteConfig.reasonsTitle}</h2>
      </div>
      <ul className="reasons-list">
        {reasons.map((reason, index) => (
          <li key={reason}>
            <span className="reasons-list__mark" aria-hidden="true">✳</span>
            <span>{reason}</span>
            <span className="reasons-list__index">٠{index + 1}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
