"use client"

import { HeroSection } from "@/components/hero-section"
import { ProjectShowcase } from "@/components/project-showcase"
import { SkillsHUD } from "@/components/skills-hud"

const skillsData = [
  {
    name: "Core & Backend",
    skills: ["Python", "TypeScript", "SQL", "PostgreSQL", "FastAPI", "Flask"],
  },
  {
    name: "AI & Data Engineering",
    skills: ["PyTorch", "Hugging Face (NLP)", "Scikit-learn", "Pandas", "NumPy", "Seaborn"],
  },
  {
    name: "Frontend & Tooling",
    skills: ["React", "Tailwind CSS", "Docker", "Git", "Jupyter", "Linux"],
  },
]

const projectsData = [
  {
    title: "Campus Transit System",
    description: "A real-time shuttle tracking portal built for university students and staff with secure role-based access control.",
    problemSolved: "Eliminated wait-time uncertainty by engineering a full-stack tracking interface with dedicated student, driver, and admin routing portals.",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Firebase"],
    demoUrl: "#",
    githubUrl: "https://github.com/syed-muksid-ali-b",
    images: ["/campus-1.png", "/campus-2.png"] // Placeholders for the inner carousel
  },
  {
    title: "Phishing Detection Engine",
    description: "An AI-powered cybersecurity tool that analyzes email and URL patterns to intercept phishing attempts.",
    problemSolved: "Prevented malicious credential harvesting by deploying a PyTorch/Hugging Face NLP model via a highly responsive FastAPI backend.",
    techStack: ["Python", "PyTorch", "FastAPI", "Hugging Face", "React"],
    demoUrl: "#",
    githubUrl: "https://github.com/syed-muksid-ali-b",
    images: ["/phish-1.png", "/phish-2.png"]
  },
  {
    title: "Career RPG Platform",
    description: "A gamified learning management system where users select job roles and level up their professional skills.",
    problemSolved: "Increased learner engagement by gamifying the educational journey, mapping complex skill trees to an intuitive, interactive UI.",
    techStack: ["React", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    demoUrl: "#",
    githubUrl: "https://github.com/syed-muksid-ali-b",
    images: ["/rpg-1.png"]
  }
]

export default function Home() {
  return (
    <main className="w-full overflow-x-hidden">
      <HeroSection />
      {/* Temporarily passing only the first project to prevent UI crashes until we upgrade the Showcase component */}
      <ProjectShowcase {...projectsData[0]} />
      <SkillsHUD categories={skillsData} />
    </main>
  )
}
