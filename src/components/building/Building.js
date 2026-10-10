
const plannedStack = [
  "Next.js",
  "TypeScript",
  "Playwright",
  "Cheerio",
  "PostgreSQL",
  "GitHub API",
];

const roadmap = [
  {
    number: "01",
    title: "Content Regression Detection",
    description:
      "Compare raw HTML with the rendered DOM to identify machine-readable content differences.",
  },
  {
    number: "02",
    title: "CI/CD Integration",
    description:
      "Introduce GitHub pull request checks, content contracts and continuous monitoring.",
  },
  {
    number: "03",
    title: "Code Intelligence",
    description:
      "Analyze source changes to identify potential causes of content regressions.",
  },
];

export default function Building() {
  return (
    <section
      className="rd-section section"
      id="research-development"
      aria-labelledby="rd-heading"
    >
      <div className="shell">
        <div className="section-heading">
          <div>
            <span className="section-kicker">
              / RESEARCH & DEVELOPMENT
            </span>

            <h2 id="rd-heading">
              Exploring what&apos;s <em>next.</em>
            </h2>
          </div>

          <p>
            An independent software product concept
            currently in research and architecture planning.
          </p>
        </div>

        <article className="rd-card">
          <div className="rd-card-top">
            <span className="rd-category">
              DEVELOPER TOOLS / SAAS
            </span>

            <span className="rd-status">
              <span className="rd-status-dot" />
              PLANNING STAGE
            </span>
          </div>

          <div className="rd-main">
            <div className="rd-intro">
              <span className="rd-overline">
                INDEPENDENT PRODUCT CONCEPT — 001
              </span>

              <h3>
                Machine
                <br />
                Contract CI<span>.</span>
              </h3>

              <p className="rd-description">
                A proposed CI/CD developer tool designed to
                detect regressions in machine-readable
                website content before changes reach
                production.
              </p>

              <p className="rd-explanation">
                The concept focuses on comparing raw HTML
                with browser-rendered content to help
                developers identify changes that could
                affect content accessibility for AI crawlers.
              </p>
            </div>

            <div className="rd-visual" aria-label="Proposed workflow">
              <div className="rd-visual-heading">
                <span>PROPOSED WORKFLOW</span>
                <span>01 / 03</span>
              </div>

              <div className="rd-flow">
                <div className="rd-flow-step">
                  <span>01</span>
                  <strong>GitHub Pull Request</strong>
                  <small>Code change submitted</small>
                </div>

                <div className="rd-flow-line" />

                <div className="rd-flow-step">
                  <span>02</span>
                  <strong>Content Comparison</strong>
                  <small>Raw HTML vs rendered DOM</small>
                </div>

                <div className="rd-flow-line" />

                <div className="rd-flow-step">
                  <span>03</span>
                  <strong>Regression Report</strong>
                  <small>Identify content differences</small>
                </div>
              </div>
            </div>
          </div>

          <div className="rd-divider" />

          <div className="rd-lower">
            <div className="rd-roadmap">
              <h4>Development Roadmap</h4>

              {roadmap.map((item) => (
                <div className="rd-roadmap-item" key={item.number}>
                  <span>{item.number}</span>

                  <div>
                    <h5>{item.title}</h5>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rd-stack">
              <h4>Planned Technology Stack</h4>

              <div className="rd-tags">
                {plannedStack.map((technology) => (
                  <span key={technology}>
                    {technology}
                  </span>
                ))}
              </div>

              <div className="rd-note">
                <span>PROJECT STATUS</span>
                <p>
                  Research and architecture planning.
                  Implementation has not started.
                </p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
