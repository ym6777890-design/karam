import type { ReactNode } from "react";
import { gear, siteConfig } from "../data/portfolio";

function GearIcon({ kind }: { kind: string }) {
  const paths: Record<string, ReactNode> = {
    camera: (
      <>
        <path d="M4 8.5h3l1.5-2h7l1.5 2h3v10H4z" />
        <circle cx="12" cy="13.5" r="3.25" />
        <path d="M17 11h.01" />
      </>
    ),
    light: (
      <>
        <path d="M9 18h6M10 21h4M8.2 14.8a6 6 0 1 1 7.6 0c-.7.6-1.1 1.2-1.3 2.2h-5c-.2-1-.6-1.6-1.3-2.2Z" />
        <path d="M12 2v2M4.9 4.9l1.4 1.4m11.4-1.4-1.4 1.4" />
      </>
    ),
    motion: (
      <>
        <rect x="8" y="5" width="8" height="14" rx="1.5" />
        <path d="M12 5V2m-4 5H5m11 0h3m-7 12v3m-2-9 2 2 2-2" />
      </>
    ),
  };
  return (
    <svg aria-hidden="true" className="gear-card__icon" fill="none" viewBox="0 0 24 24">
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.35">
        {paths[kind]}
      </g>
    </svg>
  );
}

export default function Gear() {
  return (
    <section className="gear-section section-wrap page-gutter reveal" id="gear" aria-labelledby="gear-title">
      <div className="gear-section__heading">
        <p className="eyebrow">خلف كل إطار</p>
        <h2 id="gear-title">{siteConfig.gearTitle}</h2>
        <p>تقنيات مرنة تخدم الفكرة، وتحافظ على حضور اللحظة كما هي.</p>
      </div>
      <div className="gear-grid">
        {gear.map((item) => (
          <article className="gear-card" key={item.number}>
            <div className="gear-card__top">
              <span>{item.number}</span>
              <GearIcon kind={item.icon} />
            </div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
