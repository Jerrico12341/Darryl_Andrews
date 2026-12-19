import Reveal from "@/components/Reveal";

const Footer = () => {
  return (
    <footer className="portfolio-footer">
      <Reveal className="portfolio-container footer-inner">
        <a className="brand" href="#top" aria-label="Back to top">
          <span className="brand-mark">DA</span>
          <span className="brand-name">Darryl Andrews</span>
        </a>
        <p>Maintenance · Supply · Logistics</p>
        <a className="footer-top" href="#top">
          Back to top <span aria-hidden="true">↑</span>
        </a>
        <small>© {new Date().getFullYear()} Darryl Andrews</small>
      </Reveal>
    </footer>
  );
};

export default Footer;
