import MotorcycleIllustration from "@/components/MotorcycleIllustration";
import Reveal from "@/components/Reveal";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Darryl Andrews | Frontend Developer Apprentice",
  description:
    "Aspiring frontend developer certified in HTML, CSS, JavaScript, and React.js, with a background in troubleshooting, quality assurance, and Army logistics.",
};

const skillGroups = [
  {
    title: "Languages",
    description: "Certified in the core languages of the web.",
    skills: ["HTML5", "CSS3", "JavaScript (ES6+)"],
  },
  {
    title: "Frameworks & AI tools",
    description:
      "Building with reusable React components and AI-assisted workflows.",
    skills: ["React.js", "GitHub Copilot", "Claude"],
  },
  {
    title: "Data & systems",
    description:
      "Hands-on with the Army's logistics and maintenance systems.",
    skills: ["GCSS-Army", "TAMMS", "SQL (planned)"],
  },
  {
    title: "Core competencies",
    description: "Habits from maintenance work that carry over to code.",
    skills: [
      "Troubleshooting",
      "Quality assurance",
      "Data standardization",
      "Process optimization",
      "Cross-team collaboration",
    ],
  },
];

const projects: {
  title: string;
  description: string;
  highlights: (string | { name: string; href: string; detail: string })[];
  skills: string[];
}[] = [
  {
    title: "Freelance Work",
    description: "Commissioned freelance projects. None are currently live.",
    highlights: [
      {
        name: "D&F Andrews",
        href: "https://github.com/Jerrico12341/D-FAndrews",
        detail: "responsive business website with HTML, CSS, and JavaScript, including form validation",
      },
      {
        name: "Barber Shop",
        href: "https://github.com/Jerrico12341/Barber-Shop-Website",
        detail: "built with JavaScript",
      },
      {
        name: "Coffee Bean Place",
        href: "https://github.com/Jerrico12341/CoffeeBeanPage",
        detail: "built with React",
      },
      {
        name: "ECS-67 Safety",
        href: "https://github.com/Jerrico12341/ECS-67-Safety",
        detail: "built with JavaScript",
      },
    ],
    skills: [],
  },
  {
    title: "Portfolio Website",
    description:
      "This site: a single-page portfolio built to showcase my frontend work.",
    highlights: [
      "Reusable functional React components",
      "Responsive and keyboard-accessible navigation",
      "Deployed on Vercel",
    ],
    skills: ["React.js", "CSS"],
  },
];

const jobs = [
  {
    dates: "OCT 2021 — PRESENT",
    title: "Maintenance Administrative & Supply Technician",
    organization: "ECS-67 · Fort McCoy, WI",
    highlights: [
      "Standardize and maintain complex data trackers and logistics reports to ensure 100% inventory and status accuracy.",
      "Analyze system reports to identify equipment repair needs, managing a $25,000 monthly operational budget.",
      "Streamline daily administrative workflows and meet strict 1000-hour daily reporting deadlines.",
      "Coordinate with vendors and leadership to keep system records synchronized ahead of audits and staff visits.",
    ],
  },
  {
    dates: "JUN 2021 — OCT 2024",
    title: "Automated Logistical Specialist",
    organization: "U.S. Army Reserve · Eau Claire, WI",
    highlights: [
      "Simplified and standardized maintenance data, improving the accuracy of performance, cost, and parts tracking.",
      "Managed production control schedules and communicated real-time status updates to supported units.",
      "Maintained stock records, material control logs, and accounting reports in accordance with TAMMS.",
      "Conducted bi-weekly reviews and training for squad members.",
    ],
  },
  {
    dates: "OCT 2019 — OCT 2021",
    title: "Heavy Mobile Equipment Repairer",
    organization: "ECS-67 · Fort McCoy, WI",
    highlights: [
      "Diagnosed complex electrical and mechanical issues through systematic troubleshooting, verifying specifications before execution.",
      "Executed preventative maintenance and system repairs with strict accountability for diagnostic tools.",
    ],
  },
  {
    dates: "MAR 2005 — AUG 2016",
    title: "Petroleum Supply Specialist",
    organization: "U.S. Army · Fort Campbell, KY",
    highlights: [
      "Executed high-stakes logistical operations, security protocols, and technical service tasks in demanding environments.",
      "Earned multiple commendations for leadership and performance.",
    ],
  },
];

export default function Home() {
  return (
    <main id="top" className="portfolio-page">
      <section className="hero-section">
        <div className="portfolio-container hero-grid">
          <Reveal className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" />
              Frontend Developer Apprentice
            </p>
            <h1 className="hero-title">
              Built with care.
              <br />
              <span>Ready to ship.</span>
            </h1>
            <p className="hero-intro">
              I&apos;m Darryl Andrews, an aspiring frontend developer certified
              in HTML, CSS, JavaScript, and React.js. I bring systematic
              troubleshooting, quality assurance, and process optimization
              experience to every project.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                View my projects <span aria-hidden="true">↘</span>
              </a>
              <a
                className="button button-secondary"
                href="/darryl-andrews-resume.pdf"
                download
              >
                Download resume (PDF)
              </a>
            </div>
            <div className="hero-stats" aria-label="Career highlights">
              <div>
                <strong>100%</strong>
                <span>inventory and status accuracy</span>
              </div>
              <div>
                <strong>$25K</strong>
                <span>monthly operational budget managed</span>
              </div>
              <div>
                <strong>11+</strong>
                <span>years of active U.S. Army service</span>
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
          <span>Clean interfaces. Careful testing. Strong teams.</span>
          <a href="#about">Scroll to explore <span aria-hidden="true">↓</span></a>
        </Reveal>
      </section>

      <section id="about" className="portfolio-section about-section">
        <div className="portfolio-container about-grid">
          <Reveal className="section-heading">
            <p className="eyebrow">About</p>
            <h2>From fixing equipment to building interfaces.</h2>
          </Reveal>
          <Reveal className="about-copy" delay={100}>
            <p>
              I spent my career in Army logistics, heavy equipment repair, and
              maintenance administration. That work taught me to diagnose
              problems methodically, verify the details, and keep data
              accurate. Now I&apos;m applying the same discipline to frontend
              development.
            </p>
            <p>
              I work with HTML5, CSS3, JavaScript, and React.js, and I use
              GitHub Copilot and Claude as part of my workflow. I&apos;m ready
              to contribute reliable, detail-focused work and grow by shipping
              features on new projects.
            </p>
            <div className="about-signoff">
              <span className="signature-mark">DA</span>
              <span>Darryl Andrews <small>Frontend Developer Apprentice</small></span>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="skills" className="portfolio-section capabilities-section">
        <div className="portfolio-container">
          <Reveal className="section-heading section-heading-row">
            <div>
              <p className="eyebrow">Skills</p>
              <h2>A frontend toolkit, backed by real-world discipline.</h2>
            </div>
            <p className="section-note">
              Web development skills alongside years of data, systems, and
              troubleshooting experience.
            </p>
          </Reveal>
          <div className="capability-grid">
            {skillGroups.map((group, index) => (
              <Reveal
                key={group.title}
                className="capability-card"
                delay={index * 80}
              >
                <span className="card-index">0{index + 1}</span>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <ul className="skill-tags" aria-label={`${group.title} skills`}>
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
                <span className="card-line" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="portfolio-section about-section">
        <div className="portfolio-container">
          <Reveal className="section-heading section-heading-row">
            <div>
              <p className="eyebrow">Projects</p>
              <h2>Putting the skills to work.</h2>
              <p className="mt-6 max-w-xl border-l-2 border-[#777648] pl-4 text-sm leading-relaxed text-[#b9c1ba]">
                <strong className="text-[#e8e9e2]">
                  Budget-minded on every project.
                </strong>{" "}
                I manage a $25,000 monthly operational budget in my current
                role, and I bring that same discipline to keeping projects
                within budget.
              </p>
            </div>
            <a className="text-link" href="https://github.com/Jerrico12341">
              See my code on GitHub <span aria-hidden="true">↗</span>
            </a>
          </Reveal>
          <div className="project-grid">
            {projects.map((project, index) => (
              <Reveal
                key={project.title}
                className="capability-card"
                delay={index * 80}
              >
                <span className="card-index">0{index + 1}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="detail-list">
                  {project.highlights.map((highlight) =>
                    typeof highlight === "string" ? (
                      <li key={highlight}>{highlight}</li>
                    ) : (
                      <li key={highlight.name}>
                        <a
                          href={highlight.href}
                          aria-label={`${highlight.name} code on GitHub`}
                        >
                          {highlight.name} <span aria-hidden="true">↗</span>
                        </a>
                        : {highlight.detail}
                      </li>
                    ),
                  )}
                </ul>
                {project.skills.length > 0 && (
                  <ul
                    className="skill-tags"
                    aria-label={`${project.title} technologies`}
                  >
                    {project.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                )}
                <span className="card-line" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="portfolio-section experience-section">
        <div className="portfolio-container experience-grid">
          <Reveal className="section-heading experience-intro">
            <p className="eyebrow">Experience</p>
            <h2>A career shaped by service and skill.</h2>
            <p className="section-note">
              Each role strengthened the accountability, troubleshooting, and
              teamwork I now bring to frontend development.
            </p>
            <a className="text-link" href="#contact">
              Discuss an opportunity <span aria-hidden="true">↗</span>
            </a>
          </Reveal>

          <div className="timeline">
            {jobs.map((job, index) => (
              <Reveal
                key={job.title}
                className="timeline-item"
                delay={index * 80}
              >
                <div className="timeline-date">{job.dates}</div>
                <div className="timeline-content">
                  <span className="timeline-marker" aria-hidden="true">&#9786;</span>
                  <h3>{job.title}</h3>
                  <p className="timeline-org">{job.organization}</p>
                  <ul className="detail-list">
                    {job.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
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
              <p className="credential-label">Certifications &amp; training</p>
              <div className="credential-tags">
                <span>Professional JavaScript Certified</span>
                <span>HTML &amp; CSS Certified</span>
                <span>React.js</span>
                <span>GCSS-Army Course · Systems &amp; Data Management</span>
                <span>SQL Database Development · Planned</span>
              </div>
            </div>
            <div className="credential-block">
              <p className="credential-label">Military awards</p>
              <div className="award-list">
                <span><b>3 ×</b>Army Achievement Award</span>
                <span><b>1 ×</b>Army Commendation Medal</span>
                <span><b>3 ×</b>Good Conduct Award</span>
              </div>
            </div>
            <div className="education-note">
              <span className="education-icon" aria-hidden="true">+</span>
              <p>
                High School Diploma
                <small>Munford High School · Munford, AL</small>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="portfolio-container">
          <Reveal className="contact-card">
            <div>
              <p className="eyebrow">Contact</p>
              <h2>Let&apos;s build something reliable.</h2>
              <p>
                I&apos;m looking for a frontend developer apprenticeship where
                I can contribute, keep learning, and ship features with a team.
              </p>
            </div>
            <div className="contact-availability">
              <a href="mailto:Jerrico12341@gmail.com">
                Jerrico12341@gmail.com
              </a>
              <a href="https://github.com/Jerrico12341">GitHub</a>
              <a href="https://www.linkedin.com/in/darryl-andrews-58800a158">
                LinkedIn
              </a>
              <span className="contact-location">Elroy, WI 53929</span>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
