"use client"

import { motion } from "framer-motion"

const techCategories = [
  {
    title: "Frontend",
    icon: "🎨",
    description: "Building beautiful user interfaces",
    items: [
      { name: "Next.js", level: "Expert" },
      { name: "React", level: "Expert" },
      { name: "Tailwind CSS", level: "Expert" },
      { name: "Framer Motion", level: "Advanced" },
    ],
  },
  {
    title: "Backend",
    icon: "⚙️",
    description: "Scalable server-side solutions",
    items: [
      { name: "Node.js", level: "Expert" },
      { name: "Express", level: "Advanced" },
      { name: "REST APIs", level: "Expert" },
      { name: "Real-time Systems", level: "Advanced" },
    ],
  },
  {
    title: "Database",
    icon: "🗄️",
    description: "Data management & optimization",
    items: [
      { name: "MongoDB", level: "Advanced" },
      { name: "PostgreSQL", level: "Intermediate" },
      { name: "Firebase", level: "Intermediate" },
      { name: "Redis", level: "Intermediate" },
    ],
  },
  {
    title: "Tools & DevOps",
    icon: "🛠️",
    description: "Performance & deployment",
    items: [
      { name: "Git", level: "Expert" },
      { name: "Docker", level: "Advanced" },
      { name: "GitHub Actions", level: "Intermediate" },
      { name: "Vercel", level: "Expert" },
    ],
  },
]

export default function TechStack() {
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

  const categoryVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4 },
    },
  }

  const getLevelColor = (level) => {
    switch (level) {
      case "Expert":
        return "from-cyan-500 to-blue-500"
      case "Advanced":
        return "from-purple-500 to-pink-500"
      case "Intermediate":
        return "from-amber-500 to-orange-500"
      default:
        return "from-gray-500 to-gray-600"
    }
  }

  return (
    <section
      id="tech"
      className="relative py-32 px-6 overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white"
    >
      {/* Background Decorative Elements */}
      <div className="absolute top-20 right-0 w-80 h-80 bg-gradient-to-bl from-cyan-400/10 to-transparent rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-gradient-to-tr from-purple-400/10 to-transparent rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-200/50 mb-6"
          >
            <span className="text-sm font-semibold bg-gradient-to-r from-cyan-600 to-purple-600 bg-clip-text text-transparent">
              ⚡ TECH EXPERTISE
            </span>
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent mb-6">
            Tech Stack
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            A comprehensive toolkit of modern technologies that I use to build
            fast, scalable, and high-performance web applications.
          </p>
        </motion.div>

        {/* Tech Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
        >
          {techCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              variants={categoryVariants}
              className="group relative"
            >
              {/* Category Card */}
              <div className="h-full bg-white rounded-2xl border border-gray-200/50 p-8 shadow-sm hover:shadow-2xl transition-all duration-300 hover:border-cyan-400/50">
                
                {/* Category Header */}
                <div className="mb-6">
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    transition={{ duration: 0.3 }}
                    className="text-4xl mb-3 inline-block"
                  >
                    {category.icon}
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {category.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {category.description}
                  </p>
                </div>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-6" />

                {/* Tech Items */}
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="space-y-3"
                >
                  {category.items.map((item, itemIndex) => (
                    <motion.div
                      key={itemIndex}
                      variants={itemVariants}
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-center justify-between group/item"
                    >
                      <div>
                        <p className="font-semibold text-gray-900 group-hover/item:text-transparent group-hover/item:bg-gradient-to-r group-hover/item:from-cyan-500 group-hover/item:to-purple-500 group-hover/item:bg-clip-text transition-all duration-300">
                          {item.name}
                        </p>
                      </div>
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className={`text-xs font-semibold px-3 py-1 rounded-full bg-gradient-to-r ${getLevelColor(
                          item.level
                        )} text-white shadow-sm`}
                      >
                        {item.level}
                      </motion.div>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Card Glow on Hover */}
                <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-cyan-400/50 transition-all duration-300 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* All Skills Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 p-12 md:p-16 shadow-2xl"
        >
          {/* Decorative Grid */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-grid-white/[0.2]" />
          </div>

          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Collaborate?
            </h3>
            <p className="text-lg text-white/90 mb-8 max-w-2xl">
              With expertise across the full stack, I'm equipped to tackle any
              technical challenge and deliver solutions that exceed expectations.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-xl bg-white text-transparent bg-gradient-to-r from-cyan-500 to-purple-600 bg-clip-text font-semibold hover:shadow-lg transition-all duration-300"
              onClick={() => {
                const contactSection = document.querySelector("#contact")
                contactSection?.scrollIntoView({ behavior: "smooth" })
              }}
            >
              Let's Build Something Great
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}