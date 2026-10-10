
import Link from "next/link";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { projects, skillGroups } from "@/lib/projects";

import Impact from "@/components/impact/Impact";
import Process from "@/components/process/Process";
import Building from "@/components/building/Building";

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function SectionHeading({
  number,
  label,
  title,
  accent,
  description,
}) {
  return (
    <div className="section-heading">
      <div>
        <span className="section-kicker">
          / {number} — {label}
        </span>

        <h2>
          {title} <em>{accent}</em>
        </h2>
      </div>

      <p>{description}</p>
    </div>
  );
}

function ProjectVisual({ project }) {
  return (
    <div className={`project-art art-${project.color}`}>
      <div className="art-glow" />

      <div className="art-window">
        <div className="window-top">
          <span />
          <span />
          <span />
          <i>{project.name.toLowerCase()}</i>
        </div>

        <div className="art-content">
          <span className="mock-eyebrow">
            {project.kind.toUpperCase()}
          </span>

          <div className="mock-heading">
            {project.name}
            <span>.</span>
          </div>

          <div className="mock-lines">
            <b />
            <b />
            <b />
          </div>

          <div className="mock-metrics">
            <span>DESIGN</span>
            <span>DEVELOP</span>
            <span>DEPLOY</span>
          </div>
        </div>
      </div>

      <div className="art-decoration">
        {project.number} / SELECTED WORK
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Nav />

      <main>
        {/* ===================================
            01 — HERO
        =================================== */}

        <section className="hero shell" id="top">
          <div className="hero-left">
            <div className="eyebrow">
              <span className="status-dot" />

              FULL-STACK PRODUCT DEVELOPER

              <span className="eyebrow-year">
                / 2026
              </span>
            </div>

            <h1>
              Building digital
              <br />

              <span className="gradient-ink">
                products
              </span>{" "}
              that

              <br />

              actually <i>perform.</i>
            </h1>

            <p className="hero-description">
              I&apos;m <strong>Umair Tufail</strong> —
              a full-stack Next.js developer focused on
              modern web applications, SaaS development,
              interactive tools and eCommerce experiences.
            </p>

            <div className="hero-actions">
              <a
                className="button button-primary"
                href="#work"
              >
                Explore My Work <Arrow />
              </a>

              <a
                className="button button-outline"
                href="https://www.upwork.com/freelancers/~011bf9f4557bb28a52?mp_source=share"
                target="_blank"
                rel="noopener noreferrer"
              >
                Hire Me <Arrow />
              </a>
            </div>

            <div className="hero-footnote">
              <span className="small-cross">✳</span>
              BASED IN PAKISTAN · WORKING WORLDWIDE
            </div>
          </div>

          <div className="hero-right">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />

            <div className="hero-panel">
              <div className="panel-top">
                <span>
                  <span className="live-dot" />
                  LIVE PRODUCTS
                </span>

                <span>001 — 003</span>
              </div>

              <div className="hero-panel-middle">
                <span className="ghost-number">
                  03
                </span>

                <div className="metric-caption">
                  PUBLIC WEB PRODUCTS
                </div>

                <div className="panel-title">
                  From concept
                  <br />
                  to <em>production.</em>
                </div>
              </div>

              <div className="panel-bottom">
                <div>
                  DESIGN <span>↗</span>
                </div>

                <div>
                  ENGINEER <span>↗</span>
                </div>

                <div>
                  DEPLOY <span>↗</span>
                </div>
              </div>
            </div>

            <div className="floating-label">
              NEXT.JS / PRODUCT ENGINEERING
              <span>✦</span>
            </div>
          </div>
        </section>

        {/* ===================================
            02 — SELECTED PROJECTS
        =================================== */}

        <section
          id="work"
          className="work section shell"
        >
          <SectionHeading
            number="01"
            label="SELECTED WORK"
            title="Proof in the"
            accent="product."
            description="A selection of production web tools and full-stack development projects."
          />

          <div className="projects-grid">
            {projects.map((project) => (
              <article
                className="project-card"
                key={project.slug}
              >
                <ProjectVisual project={project} />

                <div className="project-detail">
                  <div>
                    <span className="project-type">
                      {project.kind}
                    </span>

                    <h3>{project.name}</h3>

                    <p>{project.description}</p>

                    <div className="tags">
                      {project.stack
                        .slice(0, 4)
                        .map((item) => (
                          <span key={item}>
                            {item}
                          </span>
                        ))}
                    </div>

                    {project.url && (
                      <div className="project-links">
                        <a
                          className="project-live-link"
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Visit Live Website <Arrow />
                        </a>
                      </div>
                    )}

                    {!project.url && project.github && (
                      <div className="project-links">
                        <a
                          className="project-live-link"
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          View GitHub Repository <Arrow />
                        </a>
                      </div>
                    )}
                  </div>

                  <Link
                    href={`/projects/${project.slug}`}
                    className="circle-arrow"
                    aria-label={`Read ${project.name} case study`}
                  >
                    <Arrow />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ===================================
            03 — PROVEN IMPACT
        =================================== */}

        <Impact />

        {/* ===================================
            04 — EXPERTISE
        =================================== */}

        <section
          id="expertise"
          className="expertise section"
        >
          <div className="shell">
            <SectionHeading
              number="02"
              label="EXPERTISE"
              title="More than"
              accent="just code."
              description="Combining full-stack engineering, search discoverability and production deployment."
            />

            <div className="expertise-grid">
              {skillGroups.map((group, index) => (
                <article
                  className="skill-card"
                  key={group.title}
                >
                  <div className="skill-top">
                    <span>
                      0{index + 1} / EXPERTISE
                    </span>

                    <span className="skill-symbol">
                      {["⌘", "◎", "◇"][index]}
                    </span>
                  </div>

                  <h3>{group.title}</h3>

                  <p>{group.description}</p>

                  <div className="skill-list">
                    {group.skills.map((skill) => (
                      <span key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="pipeline">
              <span>IDEATE</span>
              <i>→</i>

              <span>BUILD</span>
              <i>→</i>

              <span>OPTIMIZE</span>
              <i>→</i>

              <span>SHIP</span>
              <i>→</i>

              <span>GROW</span>
            </div>
          </div>
        </section>

        {/* ===================================
            05 — ABOUT
        =================================== */}

        <section
          className="impact section shell"
          id="about"
        >
          <span className="section-kicker">
            / 03 — ABOUT ME
          </span>

          <div className="impact-grid">
            <div>
              <h2>
                Not just websites.
                <br />
                <em>Working products.</em>
              </h2>

              <p>
                I build digital products with a focus
                on functionality, user experience,
                performance and maintainability.
              </p>

              <p>
                My experience includes deploying
                websites with Vercel, migrating hosting
                to Cloudflare, working on technical SEO,
                AEO and GEO, and developing interactive
                tools and full-stack applications.
              </p>

              <p>
                I am pursuing a Bachelor of Science
                in Computer Science while continuing
                to develop and operate practical web
                products.
              </p>

              <a
                className="text-link"
                href="https://github.com/Umair-coder185"
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore My GitHub <Arrow />
              </a>
            </div>

            <div className="impact-box">
              <div className="impact-head">
                SELECTED EXPERIENCE
                <span>↗</span>
              </div>

              {[
                [
                  "01",
                  "Full-Stack Development",
                  "Next.js · React · MongoDB",
                ],
                [
                  "02",
                  "Search & Growth",
                  "Technical SEO · AEO · GEO",
                ],
                [
                  "03",
                  "Deployment",
                  "Vercel · Cloudflare · GitHub",
                ],
                [
                  "04",
                  "Education",
                  "BS Computer Science · In Progress",
                ],
              ].map(([number, title, detail]) => (
                <div
                  className="impact-row"
                  key={number}
                >
                  <span>{number}</span>

                  <div>
                    {title}
                    <small>{detail}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================
            06 — DEVELOPMENT PROCESS
        =================================== */}

        <Process />

        {/* ===================================
            07 — RESEARCH & DEVELOPMENT
            MACHINE CONTRACT CI
        =================================== */}

        <Building />

        {/* ===================================
            08 — CONTACT
        =================================== */}

        <section
          className="contact section"
          id="contact"
        >
          <div className="shell contact-inner">
            <span className="section-kicker">
              / 07 — LET&apos;S CONNECT
            </span>

            <h2>
              Have a product
              <br />
              in <em>mind?</em>
            </h2>

            <p>
              Let&apos;s turn your idea into a useful,
              modern and production-ready web
              application.
            </p>

            <div className="contact-links">
              <a
                className="button button-dark"
                href="https://www.upwork.com/freelancers/~011bf9f4557bb28a52?mp_source=share"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start a Project on Upwork ↗
              </a>

              <a
                className="button contact-alt"
                href="https://www.linkedin.com/in/umair-nextjs-dev"
                target="_blank"
                rel="noopener noreferrer"
              >
                Connect on LinkedIn ↗
              </a>
            </div>

            <div className="contact-signature">
              LET&apos;S BUILD SOMETHING MEANINGFUL
              <span>✳</span>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
