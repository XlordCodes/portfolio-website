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
    <section className="relative min-h-screen w-full py-20 px-4 flex items-center">
      {/* Background glow */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute right-0 top-1/2 h-96 w-96 rounded-full radial-glow-purple -z-5"
          animate={{
            y: [0, 50, 0],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{
            duration: 7,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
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
          className="glass-effect rounded-2xl overflow-hidden border border-accent-indigo/20"
          whileHover={{ boxShadow: "0 0 60px rgba(99, 102, 241, 0.2)" }}
          transition={{ duration: 0.3 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* Image section */}
            <div className="relative h-96 lg:h-auto min-h-96 bg-gradient-to-br from-accent-indigo/10 to-accent-purple/10 overflow-hidden group">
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
                    <div className="relative bg-gradient-to-br from-accent-indigo/20 to-accent-purple/20 backdrop-blur-md px-8 py-12 rounded-lg border border-accent-cyan/20">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-accent-cyan mb-2">AI</div>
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
