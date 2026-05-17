"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Github, Linkedin, Mail, ExternalLink, ArrowUp } from "lucide-react"

const navigationLinks = [
  { label: "Home", href: "#" },
  { label: "Projects", href: "#projects" },
  { label: "Tech Stack", href: "#tech" },
  { label: "Contact", href: "#contact" },
]

const socialLinks = [
  { icon: Github, label: "GitHub", href: "https://github.com", color: "hover:text-gray-900" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com", color: "hover:text-blue-600" },
  { icon: Mail, label: "Email", href: "mailto:your@email.com", color: "hover:text-cyan-600" },
]

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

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
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-black text-white px-6 py-16">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-cyan-500/10 to-transparent rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-purple-500/10 to-transparent rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-4 gap-12 mb-16"
        >
          {/* Brand Section */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <Link href="/" className="inline-block group mb-6">
              <h3 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                Umair
                <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                  .
                </span>
              </h3>
            </Link>

            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Full-stack developer specializing in building modern, scalable web
              applications with Next.js, React, and Node.js. Let's create
              something amazing together.
            </p>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    className={`p-3 rounded-lg bg-white/10 border border-white/20 text-gray-300 ${social.color} transition-all duration-300 hover:bg-white/20 hover:border-white/40`}
                    title={social.label}
                  >
                    <Icon size={20} />
                  </motion.a>
                )
              })}
            </div>
          </motion.div>

          {/* Quick Navigation */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <h4 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"></span>
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navigationLinks.map((link, index) => (
                <motion.li key={index} whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                    <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <h4 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"></span>
              Services
            </h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="hover:text-white transition-colors duration-300 cursor-pointer flex items-center gap-2 group">
                <span className="w-1 h-1 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                Full-Stack Development
              </li>
              <li className="hover:text-white transition-colors duration-300 cursor-pointer flex items-center gap-2 group">
                <span className="w-1 h-1 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                UI/UX Design
              </li>
              <li className="hover:text-white transition-colors duration-300 cursor-pointer flex items-center gap-2 group">
                <span className="w-1 h-1 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                API Development
              </li>
              <li className="hover:text-white transition-colors duration-300 cursor-pointer flex items-center gap-2 group">
                <span className="w-1 h-1 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                Technical Consulting
              </li>
            </ul>
          </motion.div>

          {/* CTA Card */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-1 bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-purple-500/20 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:border-cyan-400/50 transition-all duration-300"
          >
            <h4 className="text-lg font-bold mb-3">Ready to Start?</h4>
            <p className="text-gray-400 text-sm mb-6">
              Let's discuss your next project and bring your ideas to life.
            </p>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105 w-full justify-center"
            >
              Get in Touch
              <ExternalLink size={16} />
            </Link>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8" />

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="flex flex-col md:flex-row items-center justify-between gap-6"
        >
          {/* Left: Copyright */}
          <div className="text-center md:text-left text-gray-400 text-sm">
            <p>
              © {new Date().getFullYear()} Umair. All rights reserved.
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Crafted with ❤️ using Next.js, React, and Tailwind CSS
            </p>
          </div>

          {/* Right: Scroll to Top Button */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-gray-300 hover:bg-white/20 hover:border-cyan-400/50 hover:text-cyan-400 transition-all duration-300"
            title="Scroll to top"
          >
            <span className="text-sm font-semibold">Back to Top</span>
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ArrowUp size={16} />
            </motion.div>
          </motion.button>
        </motion.div>

        {/* Bottom Accent Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-8 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-full origin-left"
        />
      </div>
    </footer>
  )
}