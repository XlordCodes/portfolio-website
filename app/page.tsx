import { HeroSection } from "@/components/hero-section"
import { ProjectShowcase } from "@/components/project-showcase"
import { SkillsHUD } from "@/components/skills-hud"

const skillsData = [
  {
    name: "Core",
    skills: ["Python", "Data Science", "Machine Learning", "Statistics", "SQL", "Analysis"],
  },
  {
    name: "Machine Learning",
    skills: ["TensorFlow", "PyTorch", "Scikit-learn", "XGBoost", "Deep Learning", "NLP"],
  },
  {
    name: "DevOps & Tools",
    skills: ["Docker", "Git", "GitHub", "Jupyter", "Pandas", "NumPy", "AWS", "Linux"],
  },
]

const projectData = {
  title: "Advanced AI Solution",
  description:
    "A sophisticated machine learning platform designed to process and analyze complex datasets at scale, providing actionable insights through intelligent pattern recognition.",
  problemSolved:
    "Transformed raw, unstructured data streams into meaningful predictive models, enabling organizations to make data-driven decisions in real-time while reducing processing time by 75%.",
  techStack: ["Python", "TensorFlow", "PostgreSQL", "Docker", "AWS", "FastAPI"],
  demoUrl: "#",
  githubUrl: "https://github.com/syed-muksid-ali-b",
}

export default function Home() {
  return (
    <main className="w-full overflow-x-hidden">
      <HeroSection />
      <ProjectShowcase {...projectData} />
      <SkillsHUD categories={skillsData} />
    </main>
  )
}
