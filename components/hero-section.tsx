"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { MouseSpotlight } from "./mouse-spotlight"

export function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20,
        mass: 1,
      },
    },
  }

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black">
      <MouseSpotlight />

      {/* Background glows */}
      <motion.div
        className="absolute left-[-10%] top-[-10%] h-[600px] w-[600px] rounded-full radial-glow-indigo opacity-20 blur-[120px] -z-5"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute right-[-5%] bottom-[-5%] h-[500px] w-[500px] rounded-full radial-glow-purple opacity-10 blur-[100px] -z-5"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{ duration: 12, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />

      {/* Main content */}
      <motion.div
        className="relative z-10 flex h-screen items-center justify-center px-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="text-center max-w-4xl mx-auto">
          {/* Headline */}
          <motion.div variants={itemVariants} className="mb-6">
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-tight mb-4 select-none">
              <span className="block bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent filter drop-shadow-[0_0_1px_rgba(0,0,0,1)] drop-shadow-[0_0_2px_rgba(0,0,0,1)] drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)]">
                Syed Muksid
              </span>
              <span className="block bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent filter drop-shadow-[0_0_1px_rgba(0,0,0,1)] drop-shadow-[0_0_2px_rgba(0,0,0,1)] drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)]">
                Ali B
              </span>
            </h1>
          </motion.div>

          {/* Sub-headline with glow */}
          <motion.div variants={itemVariants} className="mb-6">
            <p className="text-xl md:text-2xl text-accent-cyan font-light tracking-tight text-glow-cyan">
              Architecting Intelligence from Complexity
            </p>
          </motion.div>

          {/* Tagline */}
          <motion.div variants={itemVariants} className="mb-12">
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              AI & Data Science Enthusiast bridging the gap between raw data and decisive action. Transforming complex
              patterns into elegant, scalable solutions.
            </p>
          </motion.div>

          {/* CTA Button with spotlight effect */}
          <motion.div variants={itemVariants} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <motion.button
              className="group relative px-8 py-4 bg-gradient-to-r from-accent-indigo to-accent-purple text-white font-medium rounded-lg overflow-hidden transition-all duration-300"
              whileHover={{
                boxShadow: "0 0 40px rgba(99, 102, 241, 0.5)",
              }}
            >
              <span className="relative flex items-center justify-center gap-2">
                View Case Study
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-accent-purple to-accent-indigo opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
            </motion.button>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            variants={itemVariants}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            animate={{
              y: [0, 8, 0],
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
            }}
          >
            <div className="text-xs text-muted-foreground tracking-widest uppercase">Scroll to explore</div>
            <div className="mt-2 flex justify-center">
              <div className="w-px h-8 bg-gradient-to-b from-accent-cyan to-transparent" />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
