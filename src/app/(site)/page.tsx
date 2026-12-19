import MotorcycleIllustration from "@/components/MotorcycleIllustration";
import Reveal from "@/components/Reveal";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Darryl Andrews | Maintenance, Supply & Logistics",
  description:
    "Maintenance administration, equipment repair, supply, and logistics experience focused on keeping people and equipment mission-ready.",
};

export default function Home() {
  return (
    <main id="top" className="portfolio-page">
      <section className="hero-section">
        <div className="portfolio-container hero-grid">
          <Reveal className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" />
              Maintenance · Supply · Logistics
            </p>
            <h1 className="hero-title">
              Equipment ready.
              <br />
              <span>Missions moving.</span>
            </h1>
            <p className="hero-intro">
              I&apos;m Darryl Andrews, a maintenance administration and supply
              professional with hands-on equipment repair, work-order
              coordination, inventory control, and logistics reporting
              experience.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#experience">
                Explore my experience <span aria-hidden="true">↘</span>
              </a>
              <a className="button button-secondary" href="#contact">
                Get in touch
              </a>
            </div>
            <div className="hero-stats" aria-label="Career highlights">
              <div>
                <strong>$25K</strong>
                <span>monthly maintenance budget</span>
              </div>
              <div>
                <strong>15+</strong>
                <span>years of service experience</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>inventory accuracy achieved</span>
              </div>
            </div>
          </Reveal>

          <Reveal className="hero-visual" delay={120}>
            <div className="visual-topline">
              <span>MY PASSION</span>
              <span>BUILT FOR THE LONG RUN</span>
            </div>
            <MotorcycleIllustration />
            <div className="visual-caption">
              <span className="caption-mark">DA</span>
              <span>Precision in every detail.</span>
              <span className="caption-number">01 — 04</span>
            </div>
          </Reveal>
        </div>
        <Reveal className="hero-bottomline portfolio-container" delay={240}>
          <span>Reliable systems. Ready equipment. Strong teams.</span>
          <a href="#about">Scroll to explore <span aria-hidden="true">↓</span></a>
        </Reveal>
      </section>

      <section id="about" className="portfolio-section about-section">
        <div className="portfolio-container about-grid">
          <Reveal className="section-heading">
            <p className="eyebrow">About</p>
            <h2>Built on experience. Driven by readiness.</h2>
          </Reveal>
          <Reveal className="about-copy" delay={100}>
            <p>
              My career has moved from hands-on equipment repair to
              maintenance administration and supply. Across each role, the
              mission has stayed the same: keep equipment accountable, work
              moving, and teams ready.
            </p>
            <p>
              I bring practical mechanical knowledge, disciplined records,
              careful inventory management, and clear communication to
              maintenance and logistics operations.
            </p>
            <div className="about-signoff">
              <span className="signature-mark">DA</span>
              <span>Darryl Andrews <small>Maintenance · Supply · Logistics</small></span>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="capabilities" className="portfolio-section capabilities-section">
        <div className="portfolio-container">
          <Reveal className="section-heading section-heading-row">
            <div>
              <p className="eyebrow">Capabilities</p>
              <h2>Keep every part of the operation in motion.</h2>
            </div>
            <p className="section-note">
              Hands-on experience across maintenance, supply, and operational
              support.
            </p>
          </Reveal>
          <div className="capability-grid">
            <Reveal className="capability-card">
              <span className="card-index">01</span>
              <h3>Equipment maintenance</h3>
              <p>
                Troubleshoot and repair heavy mobile equipment, perform
                services, and keep maintenance actions on track.
              </p>
              <span className="card-line" />
            </Reveal>
            <Reveal className="capability-card" delay={80}>
              <span className="card-index">02</span>
              <h3>Supply &amp; inventory</h3>
              <p>
                Order, receive, issue, and account for parts using GCSS-Army
                and accurate inventory records.
              </p>
              <span className="card-line" />
            </Reveal>
            <Reveal className="capability-card" delay={160}>
              <span className="card-index">03</span>
              <h3>Maintenance coordination</h3>
              <p>
                Track work orders, coordinate vendors and technicians, and
                keep stakeholders informed on progress.
              </p>
              <span className="card-line" />
            </Reveal>
            <Reveal className="capability-card" delay={240}>
              <span className="card-index">04</span>
              <h3>Readiness &amp; reporting</h3>
              <p>
                Maintain clear logistics reporting, support readiness
                decisions, and manage a $25K monthly budget.
              </p>
              <span className="card-line" />
            </Reveal>
          </div>
        </div>
      </section>

      <section id="experience" className="portfolio-section experience-section">
        <div className="portfolio-container experience-grid">
          <Reveal className="section-heading experience-intro">
            <p className="eyebrow">Experience</p>
            <h2>A career shaped by service and skill.</h2>
            <p className="section-note">
              From the shop floor to the maintenance office, each role built
              on a foundation of accountability and practical problem-solving.
            </p>
            <a className="text-link" href="#contact">
              Discuss an opportunity <span aria-hidden="true">↗</span>
            </a>
          </Reveal>

          <div className="timeline">
            <Reveal className="timeline-item">
              <div className="timeline-date">OCT 2021 — PRESENT</div>
              <div className="timeline-content">
                <span className="timeline-marker" aria-hidden="true">&#9786;</span>
                <h3>Maintenance Administrative &amp; Supply Technician</h3>
                <p className="timeline-org">ECS-67 · Maintenance operations</p>
                <ul>
                  <li>
                    Coordinate work orders, maintenance records, and logistics
                    reporting.
                  </li>
                  <li>
                    Order parts through GCSS-Army and maintain accountable
                    inventory.
                  </li>
                  <li>
                    Coordinate vendors and technicians while managing a $25K
                    monthly maintenance budget.
                  </li>
                </ul>
              </div>
            </Reveal>
            <Reveal className="timeline-item" delay={80}>
              <div className="timeline-date">JUN 2021 — OCT 2024</div>
              <div className="timeline-content">
                <span className="timeline-marker" aria-hidden="true">&#9786;</span>
                <h3>Automated Logistical Specialist</h3>
                <p className="timeline-org">U.S. Army Reserve</p>
                <ul>
                  <li>
                    Supported unit supply operations, stock records, and
                    logistics readiness.
                  </li>
                  <li>
                    Processed and tracked supply transactions with attention
                    to accountability.
                  </li>
                </ul>
              </div>
            </Reveal>
            <Reveal className="timeline-item" delay={160}>
              <div className="timeline-date">OCT 2019 — OCT 2021</div>
              <div className="timeline-content">
                <span className="timeline-marker" aria-hidden="true">&#9786;</span>
                <h3>Heavy Mobile Equipment Repairer</h3>
                <p className="timeline-org">ECS-67 · Equipment maintenance</p>
                <ul>
                  <li>
                    Inspected, serviced, and repaired heavy mobile equipment.
                  </li>
                  <li>
                    Diagnosed mechanical issues and supported equipment
                    availability.
                  </li>
                </ul>
              </div>
            </Reveal>
            <Reveal className="timeline-item" delay={240}>
              <div className="timeline-date">MAR 2005 — AUG 2016</div>
              <div className="timeline-content">
                <span className="timeline-marker" aria-hidden="true">&#9786;</span>
                <h3>Petroleum Supply Specialist</h3>
                <p className="timeline-org">U.S. Army</p>
                <ul>
                  <li>
                    Supported petroleum supply operations and unit readiness
                    during military service.
                  </li>
                  <li>
                    Built a foundation in safety, logistics, teamwork, and
                    dependable execution.
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="credentials" className="portfolio-section credentials-section">
        <div className="portfolio-container credentials-grid">
          <Reveal className="section-heading">
            <p className="eyebrow">Credentials</p>
            <h2>Always learning. Proud to serve.</h2>
          </Reveal>
          <Reveal className="credentials-content" delay={100}>
            <div className="credential-block">
              <p className="credential-label">Training &amp; certifications</p>
              <div className="credential-tags">
                <span>GCSS-Army Course</span>
                <span>HTML &amp; CSS Certification</span>
                <span>Professional JavaScript Certification</span>
                <span>React.js · In progress</span>
              </div>
            </div>
            <div className="credential-block">
              <p className="credential-label">Selected military awards</p>
              <div className="award-list">
                <span>Army Achievement Medal</span>
                <span>Army Commendation Medal</span>
                <span>Good Conduct Medal</span>
                <span>Overseas Service Ribbon</span>
                <span>NATO Medal</span>
                <span>Professional Development Ribbon</span>
              </div>
            </div>
            <div className="education-note">
              <span className="education-icon" aria-hidden="true">+</span>
              <p>
                High school diploma · Munford High School
                <small>Continuing professional development in technology.</small>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="portfolio-container">
          <Reveal className="contact-card">
            <div>
              <p className="eyebrow">New Experiences</p>
              <h2>Ready to keep the mission moving?</h2>
              <p>
                I&apos;m branching out to new adventures. Open to new experiences 
                in the Web Development field. 
              </p>
            </div>
            <p className="contact-availability">
              <a href="mailto:Jerrico12341@gmail.com">
                Jerrico12341@gmail.com
              </a>
              <span className="contact-location">Elroy, WI 53929</span>
            </p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
