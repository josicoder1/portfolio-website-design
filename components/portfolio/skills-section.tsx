"use client"

import { motion } from "framer-motion"
import {
  BarChart3,
  Blocks,
  BookOpen,
  Code2,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  Leaf,
  Package,
  Radio,
  Server,
  Settings,
  Smartphone,
  Terminal,
  TestTube,
  Workflow,
  Zap,
} from "lucide-react"
import { SkillCard } from "./skill-card"

const skillCategories = [
  {
    title: "Frontend",
    description: "Building responsive, accessible user interfaces",
    skills: [
      { icon: FileCode2, name: "React / Next.js", level: "Expert" },
      { icon: Blocks, name: "TypeScript", level: "Expert" },
      { icon: Zap, name: "Vite", level: "Advanced" },
      { icon: Layers, name: "Tailwind CSS", level: "Expert" },
      { icon: BarChart3, name: "D3.js", level: "Advanced" },
      { icon: Smartphone, name: "React Native", level: "Advanced" },
    ],
  },
  {
    title: "Backend",
    description: "Scalable APIs and server-side solutions",
    skills: [
      { icon: Server, name: "Node.js", level: "Expert" },
      { icon: Server, name: "ASP.NET Core (.NET 8)", level: "Advanced" },
      { icon: Leaf, name: "Spring Boot", level: "Advanced" },
      { icon: Code2, name: "PHP", level: "Advanced" },
      { icon: Layers, name: "Entity Framework Core", level: "Advanced" },
      { icon: Database, name: "Microsoft SQL Server", level: "Advanced" },
      { icon: Database, name: "MySQL", level: "Advanced" },
      { icon: Database, name: "PostgreSQL", level: "Advanced" },
      { icon: Globe, name: "GraphQL", level: "Advanced" },
      { icon: Workflow, name: "REST APIs", level: "Expert" },
      { icon: Radio, name: "WebSocket", level: "Advanced" },
    ],
  },
  {
    title: "Tools & DevOps",
    description: "Modern development workflow and deployment",
    skills: [
      { icon: GitBranch, name: "Git / GitHub", level: "Expert" },
      { icon: Terminal, name: "Docker", level: "Advanced" },
      { icon: BookOpen, name: "Swagger / OpenAPI", level: "Advanced" },
      { icon: Package, name: "XAMPP", level: "Advanced" },
      { icon: Settings, name: "AWS / Vercel", level: "Advanced" },
      { icon: TestTube, name: "Jest / Testing", level: "Advanced" },
    ],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const cardVariants = {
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

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-24 border-b border-border bg-card/5"
      aria-labelledby="skills-heading"
    >
      <div className="container mx-auto px-8 sm:px-12 lg:px-16">
        <motion.div
          className="max-w-3xl mx-auto text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-primary font-mono text-sm tracking-wider uppercase mb-4">
            Skills & Technologies
          </p>
          <h2
            id="skills-heading"
            className="font-mono text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance"
          >
            My technical toolkit
          </h2>
          <p className="text-muted-foreground text-pretty">
            I work with modern technologies and frameworks to build scalable,
            performant applications. Here are some of my core competencies.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {skillCategories.map((category) => (
            <motion.article
              key={category.title}
              variants={cardVariants}
              className="p-6 rounded-none bg-card/20 border border-border"
              aria-labelledby={`skill-category-${category.title.toLowerCase()}`}
            >
              <h3
                id={`skill-category-${category.title.toLowerCase()}`}
                className="text-lg font-semibold text-foreground mb-2"
              >
                {category.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-6 text-pretty">
                {category.description}
              </p>
              <ul className="space-y-3" role="list" aria-label={`${category.title} skills`}>
                {category.skills.map((skill, index) => (
                  <li key={skill.name}>
                    <SkillCard
                      icon={skill.icon}
                      name={skill.name}
                      level={skill.level}
                      delay={index * 0.1}
                    />
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
