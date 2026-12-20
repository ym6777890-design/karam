import { siteConfig } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="site-footer page-gutter">
      <a className="wordmark wordmark--footer" href="#top" aria-label="Back to top">
        <span className="wordmark__symbol" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span>
          <strong>{siteConfig.name}</strong>
          <small>{siteConfig.footerLine}</small>
        </span>
      </a>
      <p>Portfolio concept · {new Date().getFullYear()}</p>
      <a className="footer-top" href="#top">Back to top <span aria-hidden="true">↑</span></a>
    </footer>
  );
}
