"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"

export default function Hero() {
  return (
    <section className="relative flex items-center justify-center min-h-[90vh] w-full overflow-hidden">
      
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 -z-10 w-full h-full">
        <Image
          src="/image.png"
          alt="Hero Background"
          fill
          className="object-cover"
          priority
          quality={85}
        />
        {/* Dark Overlay for better text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/75 to-black/70" />
      </div>

      <div className="relative max-w-6xl w-full px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className="text-left md:text-left space-y-8">

      {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="w-fit px-4 py-2 text-sm font-semibold bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 rounded-full border border-green-500/50 backdrop-blur-md shadow-lg shadow-green-500/10"
            >
              ✨ Open for Opportunities
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
              className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight text-white drop-shadow-2xl tracking-tight"
            >
              I craft{" "}
              <span className="inline-block bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent animate-pulse">
                extraordinary
              </span>
              <br />
              digital experiences
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-gray-200 drop-shadow-md max-w-lg leading-relaxed"
            >
              Full-stack developer specializing in{" "}
              <span className="font-semibold text-cyan-300">Next.js</span> & scalable backend
              systems. I transform ideas into high-performance, user-centric applications.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 pt-6"
            >
              <Link
                href="#projects"
                className="group relative px-8 py-4 rounded-xl font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-105"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-cyan-400 to-blue-500 transition-opacity duration-300" />
                <span className="relative flex items-center justify-center gap-2">
                  Explore Work
                  <motion.span
                    initial={{ x: 0 }}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.3 }}
                  >
                    →
                  </motion.span>
                </span>
              </Link>

              <Link
                href="#contact"
                className="group px-8 py-4 rounded-xl border-2 border-white/40 text-white font-semibold backdrop-blur-sm hover:border-white hover:bg-white/10 transition-all duration-300"
              >
                Let's Connect
              </Link>
            </motion.div>
          </div>

          {/* Right: Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative hidden md:flex justify-center items-center"
          >
            {/* Decorative Glow Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-3xl blur-2xl opacity-30 -z-10" />
            
            {/* Image Container with Border */}
            <div className="relative w-90 h-90 rounded-3xl overflow-hidden border border-white/20 shadow-2xl group">
              <Image
                src="/projects/image2.png"
                alt="Profile Picture"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                quality={85}
              />
              
              {/* Glass Overlay Top */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
              
              {/* Border Glow on Hover */}
              <div className="absolute inset-0 rounded-3xl border border-cyan-400/0 group-hover:border-cyan-400/50 transition-all duration-500 pointer-events-none" />
            </div>

            {/* Floating Accent Elements */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute top-10 -left-10 w-20 h-20 bg-cyan-500/20 rounded-full blur-xl"
            />
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute bottom-10 -right-10 w-24 h-24 bg-purple-500/20 rounded-full blur-xl"
            />
          </motion.div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors duration-300 cursor-pointer" onClick={() => {
          const projectsSection = document.querySelector("#projects")
          projectsSection?.scrollIntoView({ behavior: "smooth" })
        }}>
          <span className="text-xs font-semibold uppercase tracking-widest">Scroll</span>
          <div className="w-5 h-8 border border-white/40 rounded-full flex items-start justify-center p-1.5">
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-2 bg-gradient-to-b from-cyan-400 to-transparent rounded-full"
            />
          </div>
        </div>
      </motion.div>
    </section>
  )
}