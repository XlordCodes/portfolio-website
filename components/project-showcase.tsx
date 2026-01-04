"use client"

import { motion } from "framer-motion"
import { ExternalLink, Github } from "lucide-react"

interface ProjectShowcaseProps {
  title: string
  description: string
  problemSolved: string
  techStack: string[]
  imageUrl?: string
  demoUrl?: string
  githubUrl?: string
}

export function ProjectShowcase({
  title,
  description,
  problemSolved,
  techStack,
  imageUrl,
  demoUrl,
  githubUrl,
}: ProjectShowcaseProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20,
      },
    },
  }

  return (
    <section className="relative min-h-screen w-full py-32 px-4 flex items-center">
      {/* Background glow */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.03)_0%,transparent_70%)]" />
      </div>

      <motion.div
        className="w-full max-w-6xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Section title */}
        <motion.div variants={itemVariants} className="mb-16">
          <p className="text-sm text-accent-cyan font-light tracking-widest uppercase mb-4">Featured Project</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Selected Work</h2>
        </motion.div>

        {/* Project card */}
        <motion.div
          variants={itemVariants}
          className="relative group glass-effect rounded-3xl overflow-hidden border border-white/[0.05] bg-white/[0.01]"
          whileHover={{ y: -5 }}
          transition={{ duration: 0.4 }}
        >
          {/* Animated border beam effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-accent-indigo/0 via-accent-indigo/20 to-accent-indigo/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 relative z-10">
            {/* Image section */}
            <div className="relative h-[450px] lg:h-auto overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 opacity-60" />
              {imageUrl ? (
                <img
                  src={imageUrl || "/placeholder.svg"}
                  alt={title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="relative">
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-accent-indigo to-accent-cyan rounded-lg blur-xl"
                      animate={{
                        opacity: [0.3, 0.6, 0.3],
                        scale: [0.8, 1, 0.8],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Number.POSITIVE_INFINITY,
                      }}
                    />
                    <div className="relative bg-black/40 backdrop-blur-2xl px-10 py-16 rounded-2xl border border-white/10">
                      <div className="text-center">
                        <div className="text-5xl font-bold bg-gradient-to-br from-accent-cyan to-accent-indigo bg-clip-text text-transparent mb-2">
                          AI
                        </div>
                        <div className="text-sm text-muted-foreground">Data Science</div>
                        <div className="text-sm text-muted-foreground">Project</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Content section */}
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <motion.div variants={itemVariants} className="mb-6">
                <h3 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4 text-foreground">{title}</h3>
                <p className="text-base text-muted-foreground leading-relaxed">{description}</p>
              </motion.div>

              {/* Problem solved */}
              <motion.div variants={itemVariants} className="mb-8">
                <h4 className="text-sm font-semibold text-accent-cyan tracking-widest uppercase mb-3">
                  Problem Solved
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{problemSolved}</p>
              </motion.div>

              {/* Tech stack */}
              <motion.div variants={itemVariants} className="mb-8">
                <h4 className="text-sm font-semibold text-accent-indigo tracking-widest uppercase mb-4">Tech Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {techStack.map((tech, idx) => (
                    <motion.span
                      key={idx}
                      className="px-3 py-1.5 text-xs font-medium text-accent-cyan border border-accent-cyan/30 rounded-full glass-effect hover:border-accent-cyan/60 transition-all duration-300"
                      whileHover={{
                        boxShadow: "0 0 20px rgba(0, 240, 255, 0.3)",
                        scale: 1.05,
                      }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.div>

              {/* Action buttons */}
              <motion.div variants={itemVariants} className="flex gap-4">
                {demoUrl && (
                  <motion.a
                    href={demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-accent-indigo to-accent-purple text-white text-sm font-medium rounded-lg hover:shadow-lg hover:shadow-accent-indigo/50 transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View Demo
                    <ExternalLink className="w-4 h-4" />
                  </motion.a>
                )}
                {githubUrl && (
                  <motion.a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 border border-accent-cyan/30 text-accent-cyan text-sm font-medium rounded-lg hover:bg-accent-cyan/5 transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Github className="w-4 h-4" />
                    View Code
                  </motion.a>
                )}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
