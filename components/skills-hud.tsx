"use client"

import { motion } from "framer-motion"

interface SkillCategory {
  name: string
  skills: string[]
  icon?: string
}

interface SkillsHUDProps {
  categories: SkillCategory[]
}

export function SkillsHUD({ categories }: SkillsHUDProps) {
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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20,
      },
    },
  }

  const skillVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 150,
        damping: 25,
      },
    },
  }

  return (
    <section className="relative min-h-screen w-full py-32 px-4 flex items-center">
      {/* Background glow */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute left-0 top-1/2 h-96 w-96 rounded-full radial-glow-cyan -z-5"
          animate={{
            y: [0, -50, 0],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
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
        <motion.div variants={categoryVariants} className="mb-20">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-12 bg-accent-cyan" />
            <p className="text-sm text-accent-cyan font-medium tracking-[0.3em] uppercase">Technical Arsenal</p>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-white">The Engine</h2>
          <p className="text-base text-muted-foreground mt-4 max-w-2xl">
            A comprehensive suite of tools and technologies crafted to solve complex data science and AI challenges at
            scale.
          </p>
        </motion.div>

        {/* HUD Grid */}
        <motion.div variants={containerVariants} className="space-y-12">
          {categories.map((category, categoryIdx) => (
            <motion.div key={categoryIdx} variants={categoryVariants} className="group">
              {/* Category header */}
              <div className="flex items-center gap-6 mb-8">
                <p className="text-lg font-semibold tracking-wide text-white/90 whitespace-nowrap">{category.name}</p>
                <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 to-transparent" />
              </div>

              {/* Skills grid */}
              <motion.div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4" variants={containerVariants}>
                {category.skills.map((skill, skillIdx) => (
                  <motion.div
                    key={skillIdx}
                    variants={skillVariants}
                    className="group/skill"
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="relative bg-white/[0.03] backdrop-blur-md rounded-xl px-5 py-4 text-center border border-white/[0.05] overflow-hidden transition-all duration-500 hover:border-accent-cyan/40 hover:bg-white/[0.06] hover:shadow-[0_0_25px_rgba(0,240,255,0.1)]">
                      {/* Glow effect on hover */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-accent-indigo/20 to-accent-cyan/20 opacity-0 group-hover/skill:opacity-100 transition-opacity duration-300"
                        layoutId={`glow-${categoryIdx}-${skillIdx}`}
                      />

                      {/* Content */}
                      <p className="relative text-xs font-medium text-accent-cyan group-hover/skill:text-accent-cyan transition-colors duration-300">
                        {skill}
                      </p>

                      {/* Pulse indicator */}
                      <motion.div
                        className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-accent-cyan rounded-full"
                        animate={{
                          opacity: [0.5, 1, 0.5],
                        }}
                        transition={{
                          duration: 2 + Math.random() * 1,
                          repeat: Number.POSITIVE_INFINITY,
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Data stream visual */}
        <motion.div
          className="mt-16 p-8 glass-effect rounded-xl border border-accent-indigo/20"
          variants={categoryVariants}
          whileHover={{ boxShadow: "0 0 40px rgba(99, 102, 241, 0.2)" }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-accent-cyan tracking-widest uppercase mb-2">Core Competencies</p>
              <p className="text-sm text-muted-foreground">
                Specialized in building end-to-end AI & ML solutions from data preprocessing to production deployment.
              </p>
            </div>
            <motion.div
              className="text-4xl font-bold text-accent-indigo ml-8"
              animate={{
                y: [0, -5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
              }}
            >
              {"◆"}
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
