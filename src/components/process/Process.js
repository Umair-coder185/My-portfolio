
const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand the product goals, user needs and technical requirements.",
  },
  {
    number: "02",
    title: "Architect",
    description:
      "Plan application structure, interfaces, data flow and integrations.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "Build maintainable, responsive applications with modern web technologies.",
  },
  {
    number: "04",
    title: "Deploy & Improve",
    description:
      "Launch, test, optimize performance and continuously improve the product.",
  },
];

export default function Process() {
  return (
    <section className="process-section section" id="process">
      <div className="shell">
        <div className="section-heading">
          <div>
            <span className="section-kicker">
              / 04 — HOW I WORK
            </span>

            <h2>
              Thoughtful by <em>design.</em>
            </h2>
          </div>

          <p>
            A practical approach to building reliable
            digital products from idea to launch.
          </p>
        </div>

        <div className="process-grid">
          {steps.map((step) => (
            <article className="process-item" key={step.number}>
              <span className="process-number">
                {step.number}
              </span>

              <h3>{step.title}</h3>

              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
