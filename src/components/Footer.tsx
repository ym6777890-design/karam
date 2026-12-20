import { siteConfig } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="site-footer page-gutter">
      <a className="wordmark wordmark--footer" href="#top" aria-label="العودة إلى أعلى الصفحة">
        <span className="wordmark__seal" aria-hidden="true">م</span>
        <span className="wordmark__copy">
          <strong>{siteConfig.name}</strong>
          <small>Photography · Visual stories</small>
        </span>
      </a>
      <p>© 2026 {siteConfig.copyright}</p>
      <a className="footer-top" href="#top">إلى الأعلى <span aria-hidden="true">↑</span></a>
    </footer>
  );
}
