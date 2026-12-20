import { useState } from "react";
import { siteConfig } from "../data/portfolio";

const navigation = [
  { href: "#about", label: "من أنا" },
  { href: "#work", label: "أعمالي" },
  { href: "#services", label: "الخدمات" },
  { href: "#gear", label: "التجهيزات" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header" id="top">
      <a className="wordmark" href="#top" aria-label={`${siteConfig.name}، إلى أعلى الصفحة`}>
        <span className="wordmark__seal" aria-hidden="true">م</span>
        <span className="wordmark__copy">
          <strong>{siteConfig.name}</strong>
          <small>{siteConfig.englishName} · Photography</small>
        </span>
      </a>
      <button
        aria-controls="site-navigation"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
        className="nav-toggle"
        onClick={() => setMenuOpen((open) => !open)}
        type="button"
      >
        <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
          {menuOpen ? (
            <path d="m6 6 12 12M18 6 6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>
      <nav
        aria-label="التنقل الرئيسي"
        className={`site-nav${menuOpen ? " is-open" : ""}`}
        id="site-navigation"
      >
        {navigation.map((item) => (
          <a href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>
            {item.label}
          </a>
        ))}
        <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>
          احجز جلستك <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}
