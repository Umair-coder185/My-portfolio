
export default function Impact() {
  const metrics = [
    {
      value: "600K+",
      label: "Search Impressions",
    },
    {
      value: "4K+",
      label: "Search Clicks",
    },
    {
      value: "42",
      label: "Published Articles",
    },
    {
      value: "3",
      label: "Live Web Products",
    },
  ];

  return (
    <section className="impact-section section" id="results">
      <div className="shell">
        <div className="section-heading">
          <div>
            <span className="section-kicker">
              / 03 — REAL-WORLD IMPACT
            </span>

            <h2>
              Built to <em>perform.</em>
            </h2>
          </div>

          <p>
            Beyond development — building, deploying
            and growing production web products.
          </p>
        </div>

        <div className="impact-metrics">
          {metrics.map((metric) => (
            <div className="impact-metric" key={metric.label}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>

        <div className="impact-summary">
          <div>
            <span className="impact-summary-label">
              FEATURED PRODUCT / COUNTFLOWS
            </span>

            <h3>
              From development to organic discovery.
            </h3>

            <p>
              Developed and maintained a web-based
              writing tools platform, with a focus on
              technical SEO, content discoverability
              and production deployment.
            </p>

            <small>
              Metrics are developer-reported and should
              be supported by dated analytics screenshots.
            </small>
          </div>

          <a
            href="https://countflows.com"
            target="_blank"
            rel="noopener noreferrer"
            className="impact-visit"
          >
            View Live Product ↗
          </a>
        </div>
      </div>
    </section>
  );
}
