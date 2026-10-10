
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { projects, getProject } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.name} — Case Study`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Nav />

      <main className="case-page">
        <section className="case-hero shell">
          <Link href="/#work" className="back-link">
            ← Back to selected work
          </Link>

          <div className="case-heading">
            <div>
              <span className="section-kicker">
                / PROJECT {project.number} — CASE STUDY
              </span>

              <h1>{project.name}<span className="accent-dot">.</span></h1>

              <p>{project.longDescription}</p>
            </div>

            <div className="case-actions">
              {project.url && (
                <a
                  className="button button-primary"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit Live Website ↗
                </a>
              )}

              <a
                className="button button-outline"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                View GitHub ↗
              </a>
            </div>
          </div>

          <div className={`case-banner art-${project.color}`}>
            <div className="case-banner-inner">
              <span>PROJECT / {project.number}</span>
              <strong>{project.name}</strong>
              <small>{project.kind}</small>
            </div>
          </div>

          <div className="case-meta">
            <div>
              <span>PROJECT TYPE</span>
              <strong>{project.kind}</strong>
            </div>
            <div>
              <span>STATUS</span>
              <strong>{project.url ? "Live Website" : "Development Project"}</strong>
            </div>
            <div>
              <span>TECHNOLOGIES</span>
              <strong>{project.stack.slice(0, 3).join(" · ")}</strong>
            </div>
          </div>
        </section>

        <section className="case-content section shell">
          <div className="case-content-main">
            <div className="case-block">
              <span className="section-kicker">
                / 01 — THE CHALLENGE
              </span>
              <h2>Understanding the problem.</h2>
              <p>{project.challenge}</p>
            </div>

            <div className="case-block">
              <span className="section-kicker">
                / 02 — THE SOLUTION
              </span>
              <h2>Building the solution.</h2>
              <p>{project.solution}</p>
            </div>

            <div className="case-block">
              <span className="section-kicker">
                / 03 — THE OUTCOME
              </span>
              <h2>From idea to implementation.</h2>
              <p>{project.outcome}</p>
            </div>
          </div>

          <aside className="case-sidebar">
            <h3>Project Highlights</h3>
            <ul>
              {project.highlights.map((highlight) => (
                <li key={highlight}>
                  <span aria-hidden="true">↗</span>
                  {highlight}
                </li>
              ))}
            </ul>

            <h3>Technology Stack</h3>
            <div className="tags">
              {project.stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </aside>
        </section>

        <section className="case-next shell">
          <span className="section-kicker">
            / KEEP EXPLORING
          </span>
          <h2>Explore more <em>work.</em></h2>
          <Link href="/#work" className="button button-primary">
            All Projects ↗
          </Link>
        </section>
      </main>

      <Footer />
    </>
  );
}
