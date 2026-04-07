"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ProjectCard } from "./project-card"

const projects = [
  {
    title: "ai-resume-analyze",
    description:
      "Build an AI-powered Resume Analyzer with React, React Router, and Puter.js! Create job listings, upload candidate resumes, and use AI to automatically evaluate and match resumes to job requirements.",
    tags: ["TypeScript", "React", "Tailwind"],
    image: "/ai1.png",
    githubUrl: "https://github.com/josicoder1/ai-resume-analyzer",
    liveUrl: "https://ai-resume-analyzer-215r-2efsgzc1x-jsphtadesse-8293s-projects.vercel.app",
    featured: true,
  },
  {
    title: "coffee-website",
    description:
      "The project is built using HTML5, CSS3, and minimal JavaScript, making it lightweight, responsive, and easy to customize for other café or restaurant websites.",
    tags: ["React", "vite"],
    image: "/coffee.png",
    githubUrl: "https://github.com/josicoder1/Coffee-Website",
    liveUrl: "https://coffee-website-sigma-three.vercel.app",
  },
  {
    title: "calculator",
    description:
      "Calculator using HTML CSS JavaScript",
    tags: ["html", "css", "javascript"],
    image: "/cal.png",
    githubUrl: "https://github.com/josicoder1/Calculator-",
    liveUrl: "https://calculator-gamma-azure-21.vercel.app",
  },
  {
    title: "Finance Dashboard",
    description:
      "Real-time financial analytics dashboard with interactive charts, portfolio tracking, and market insights.",
    tags: ["React", "D3.js", "Node.js", "WebSocket"],
    githubUrl: "https://github.com",
  },
  {
    title: "Social Media API",
    description:
      "RESTful API for a social media platform with authentication, posts, comments, and real-time notifications.",
    tags: ["Node.js", "Express", "PostgreSQL", "Redis"],
    githubUrl: "https://github.com",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="py-24 bg-card/10"
      aria-labelledby="projects-heading"
    >
      <div className="container mx-auto px-6">
        <motion.div
          className="max-w-3xl mx-auto text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-primary font-mono text-sm tracking-wider uppercase mb-4">
            Selected Work
          </p>
          <h2
            id="projects-heading"
            className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance"
          >
            Projects I&apos;ve built
          </h2>
          <p className="text-muted-foreground text-pretty">
            A collection of projects that showcase my skills in full-stack development,
            from concept to deployment.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          role="list"
          aria-label="Project showcase"
        >
          {projects.map((project) => (
            <motion.div key={project.title} variants={itemVariants} role="listitem">
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="flex justify-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <Button asChild variant="outline" size="lg" className="group bg-transparent">
            <Link
              href="https://github.com/josicoder1"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View all projects on GitHub (opens in new tab)"
            >
              View All Projects
              <ArrowRight
                className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
