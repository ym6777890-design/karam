import { siteConfig } from "../data/portfolio";

export default function Navbar() {
  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label={`${siteConfig.name}, back to top`}>
        <span className="wordmark__symbol" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span>
          <strong>{siteConfig.name}</strong>
          <small>{siteConfig.descriptor}</small>
        </span>
      </a>
      <nav className="site-nav" aria-label="Main navigation">
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a className="site-nav__contact" href="#contact">
          Enquire <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}
