"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, Github } from "lucide-react"

const categories = ["All", "SaaS", "E-commerce", "Business"]

const projects = [
  {
    slug: "saas-dashboard",
    title: "SaaS Dashboard",
    description: "Modern dashboard with analytics and role-based access.",
    tech: ["Next.js", "Tailwind", "Node.js"],
    image: "/projects/saas-1.png",
    category: "SaaS",
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    slug: "ecommerce-platform",
    title: "E-commerce Platform",
    description: "Full-stack e-commerce app with cart and payments.",
    tech: ["React", "Node.js", "MongoDB"],
    image: "/projects/saas-2.png",
    category: "E-commerce",
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    slug: "business-website",
    title: "Business Website",
    description: "High-converting website optimized for SEO.",
    tech: ["Next.js", "SEO", "Tailwind"],
    image: "/projects/saas-3.png",
    category: "Business",
    liveUrl: "#",
    codeUrl: "#",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export default function Projects() {
  const [active, setActive] = useState("All")

  const filteredProjects =
    active === "All"
      ? projects
      : projects.filter((p) => p.category === active)

  return (
    <section
      id="projects"
      className="relative py-32 px-6 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50"
    >
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-cyan-400/10 to-transparent rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-purple-400/10 to-transparent rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-200/50 mb-6"
          >
            <span className="text-sm font-semibold bg-gradient-to-r from-cyan-600 to-purple-600 bg-clip-text text-transparent">
              ✨ PORTFOLIO
            </span>
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent mb-6">
            Featured Projects
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            A curated selection of projects showcasing my expertise in building
            modern, scalable, and high-performance applications that drive
            business value.
          </p>
        </motion.div>

        {/* Filter Buttons - Premium Style */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex justify-center flex-wrap gap-3 mb-16"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActive(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                active === cat
                  ? "text-white shadow-lg shadow-cyan-500/30"
                  : "text-gray-700 hover:text-gray-900"
              }`}
            >
              {active === cat && (
                <motion.div
                  layoutId="activeFilter"
                  className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full -z-10"
                  transition={{ duration: 0.3 }}
                />
              )}
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              {/* Card Container */}
              <div className="relative h-full bg-white rounded-2xl border border-gray-200/50 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300">
                
                {/* Image Container */}
                <div className="relative h-56 overflow-hidden bg-gradient-to-br from-slate-200 to-slate-300">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Gradient Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Category Badge */}
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-xs font-semibold text-gray-900 border border-white/20"
                  >
                    {project.category}
                  </motion.div>

                  {/* View Project Button - Shows on Hover */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <Link
                      href={project.liveUrl}
                      className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2"
                    >
                      <span>View Project</span>
                      <ArrowUpRight size={18} />
                    </Link>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  {/* Title */}
                  <Link href={`/projects/${project.slug}`}>
                    <h3 className="text-2xl font-bold text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-500 group-hover:to-purple-500 group-hover:bg-clip-text transition-all duration-300">
                      {project.title}
                    </h3>
                  </Link>

                  {/* Description */}
                  <p className="text-gray-600 text-base leading-relaxed line-clamp-2">
                    {project.description}
                  </p>

                  {/* Tech Stack - Enhanced Badges */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tech.map((item, i) => (
                      <motion.span
                        key={i}
                        whileHover={{ scale: 1.08 }}
                        className="text-xs px-3 py-1.5 bg-gradient-to-r from-cyan-100 to-blue-100 text-gray-700 rounded-full font-medium border border-cyan-200/50 hover:shadow-md transition-all duration-200"
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

                  {/* Action Links - Enhanced */}
                  <div className="flex items-center justify-between pt-2">
                    <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                      <Link
                        href={project.liveUrl}
                        className="flex items-center gap-2 text-sm font-semibold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent hover:gap-3 transition-all duration-300"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight size={16} />
                      </Link>
                    </motion.div>

                    <motion.div whileHover={{ scale: 1.2 }} transition={{ duration: 0.2 }}>
                      <Link
                        href={project.codeUrl}
                        className="p-2.5 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 hover:text-gray-900 transition-all duration-300"
                        title="View Code"
                      >
                        <Github size={18} />
                      </Link>
                    </motion.div>
                  </div>
                </div>

                {/* Card Border Glow on Hover */}
                <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-cyan-400/50 transition-all duration-300 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center mt-20"
        >
          <p className="text-gray-600 mb-6">Want to see more projects?</p>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            <span>View All Projects</span>
            <ArrowUpRight size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}