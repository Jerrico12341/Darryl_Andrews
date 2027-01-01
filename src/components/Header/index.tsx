"use client";

import Reveal from "@/components/Reveal";
import { useState } from "react";

const Header = () => {
  const [navigationOpen, setNavigationOpen] = useState(false);

  return (
    <header className="portfolio-header">
      <Reveal className="portfolio-container header-inner">
        <a className="brand" href="#top" aria-label="Darryl Andrews home">
          <span className="brand-mark">DA</span>
          <span className="brand-name">Darryl Andrews</span>
        </a>
        <button
          type="button"
          className={`menu-toggle${navigationOpen ? " is-open" : ""}`}
          onClick={() => setNavigationOpen((isOpen) => !isOpen)}
          aria-expanded={navigationOpen}
          aria-controls="primary-navigation"
          aria-label={navigationOpen ? "Close navigation" : "Open navigation"}
        >
          <span />
          <span />
        </button>
        <nav
          id="primary-navigation"
          className={`portfolio-nav${navigationOpen ? " is-open" : ""}`}
          aria-label="Main navigation"
        >
          <a href="#about" onClick={() => setNavigationOpen(false)}>About</a>
          <a href="#skills" onClick={() => setNavigationOpen(false)}>Skills</a>
          <a href="#projects" onClick={() => setNavigationOpen(false)}>Projects</a>
          <a href="#experience" onClick={() => setNavigationOpen(false)}>Experience</a>
          <a href="#credentials" onClick={() => setNavigationOpen(false)}>Credentials</a>
          <a className="nav-contact" href="#contact" onClick={() => setNavigationOpen(false)}>
            Get in touch <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </Reveal>
    </header>
  );
};

export default Header;
