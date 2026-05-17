import Image from "next/image"
import { notFound } from "next/navigation"

const projects = [
  {
    slug: "saas-dashboard",
    title: "SaaS Dashboard",
    description: "A scalable analytics dashboard for modern businesses.",
    image: "/projects/saas-1.png",

    metrics: [
      { label: "Performance", value: "95+" },
      { label: "Load Time", value: "1.2s" },
      { label: "User Efficiency", value: "+40%" },
    ],

    problem:
      "Businesses struggled to manage analytics and user roles in one place, leading to inefficiencies.",

    solution:
      "Developed a centralized dashboard with role-based access, optimized queries, and modern UI for better usability.",

    tech: ["Next.js", "Node.js", "Tailwind"],

    gallery: [
      "/projects/saas-2.png",
      "/projects/saas-1.png",
    ],
  },
]

export default function ProjectPage({ params }) {
  const project = projects.find((p) => p.slug === params.slug)

  if (!project) return notFound()

  return (
    <section className="px-6 py-20">
      <div className="max-w-4xl mx-auto">

        {/* Title */}
        <h1 className="text-3xl md:text-5xl font-semibold">
          {project.title}
        </h1>

        {/* Description */}
        <p className="mt-4 text-gray-600">
          {project.description}
        </p>

        {/* Hero Image */}
        <div className="relative w-full h-64 md:h-96 mt-10 rounded-xl overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
          />
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-6 mt-10 text-center">
          {project.metrics.map((item, i) => (
            <div key={i}>
              <h3 className="text-2xl font-semibold text-indigo-600">
                {item.value}
              </h3>
              <p className="text-gray-500 text-sm">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Problem */}
        <div className="mt-12">
          <h2 className="text-xl font-semibold">Problem</h2>
          <p className="text-gray-600 mt-2 leading-relaxed">
            {project.problem}
          </p>
        </div>

        {/* Solution */}
        <div className="mt-10">
          <h2 className="text-xl font-semibold">Solution</h2>
          <p className="text-gray-600 mt-2 leading-relaxed">
            {project.solution}
          </p>
        </div>

        {/* Tech Stack */}
        <div className="mt-10 flex flex-wrap gap-2">
          {project.tech.map((t, i) => (
            <span
              key={i}
              className="px-3 py-1 bg-gray-100 rounded-full text-sm"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Gallery */}
        <div className="mt-12 grid sm:grid-cols-2 gap-6">
          {project.gallery.map((img, i) => (
            <div key={i} className="relative h-48 rounded-xl overflow-hidden">
              <Image
                src={img}
                alt="Project Image"
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {/* Links */}
        <div className="mt-12 flex gap-4">
          <a
            href="#"
            className="px-6 py-3 bg-black text-white rounded-lg"
          >
            Live Project
          </a>

          <a
            href="#"
            className="px-6 py-3 border border-gray-300 rounded-lg"
          >
            View Code
          </a>
        </div>

      </div>
    </section>
  )
}