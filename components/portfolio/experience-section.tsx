"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"

const experiences = [
  {
    type: "Internship",
    title: "Full-Stack Developer Intern",
    organization: "INSA",
    period: "2026",
    description:
      "Worked on the ITAS Tax Audit Management System for Ethiopia's Ministry of Revenue, contributing across frontend and backend development with React, Spring Boot, and cloud PostgreSQL, alongside business analysis and system design.",
    skills: [
      "React",
      "Spring Boot",
      "PostgreSQL (Cloud)",
      "Business Analysis & System Design",
    ],
  },
  {
    type: "Junior Full-Stack Developer",
    title: "Full-Stack Developer",
    organization: "Personal Project",
    period: "jan 2025 - 2025",
    description:
      "Built full-stack web applications with responsive UI, backend logic, and database integration while improving code quality and system design skills.",
    skills: ["React", "Node.js", "PHP", "MySQL", "MongoDB", "XAMPP", "HTML", "CSS", "Bootstrap", "Tailwind"],
  },
  {
    type: "Junior Frontend Developer",
    title: "Frontend Developer",
    organization: "Personal Project",
    period: "2025 - 2023",
    description:
      "Developed responsive and user-friendly interfaces, focusing on performance, usability, and modern UI practices.",
    skills: ["React","HTML", "JavaScript", "CSS", "Bootstrap", "Tailwind"],
  },
  {
    type: "Studying",
    title: "B.S. Software Engineer",
    organization: "HU university",
    period: "2015 - present",
    description:
      "Studying core software engineering concepts, programming fundamentals, and problem-solving techniques.",
    skills: ["C++", "Python"],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-24 border-b border-border bg-card/5"
      aria-labelledby="experience-heading"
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
            Experience & Education
          </p>
          <h2
            id="experience-heading"
            className="font-mono text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance"
          >
            My professional journey
          </h2>
          <p className="text-muted-foreground text-pretty">
            A timeline of my career growth and educational background.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <motion.ol
            className="relative"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            aria-label="Career timeline"
          >
            {/* Timeline line */}
            <div
              className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2"
              aria-hidden="true"
            />

            {experiences.map((item, index) => (
              <motion.li
                key={`${item.title}-${item.period}`}
                variants={itemVariants}
                className={`relative flex flex-col md:flex-row gap-8 mb-12 last:mb-0 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline dot - sharp rotated diamond */}
                <motion.div
                  className="absolute left-0 md:left-1/2 w-3.5 h-3.5 rotate-45 bg-primary border-2 border-background md:-translate-x-1/2 -translate-x-1/2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.3 }}
                  aria-hidden="true"
                />

                {/* Content */}
                <article
                  className={`md:w-1/2 ml-8 md:ml-0 ${
                    index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
                  }`}
                  aria-label={`${item.title} at ${item.organization}`}
                >
                  <motion.div
                    whileHover={{ scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                    className="p-6 rounded-none bg-card/20 border border-border hover:border-primary/60 transition-colors"
                  >
                    <div
                      className={`flex items-center gap-2 mb-2 ${
                        index % 2 === 0 ? "md:justify-end" : ""
                      }`}
                    >
                      <Badge
                        variant={item.type === "work" ? "default" : "secondary"}
                        className="text-xs"
                      >
                        {item.type === "work" ? "Work" : "Education"}
                      </Badge>
                      <time className="text-sm text-muted-foreground font-mono">
                        {item.period}
                      </time>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      {item.title}
                    </h3>
                    <p className="text-primary text-sm mb-3">
                      {item.organization}
                    </p>
                    <p className="text-muted-foreground text-sm mb-4 text-pretty">
                      {item.description}
                    </p>
                    <ul
                      className={`flex flex-wrap gap-2 ${
                        index % 2 === 0 ? "md:justify-end" : ""
                      }`}
                      role="list"
                      aria-label="Skills and technologies"
                    >
                      {item.skills.map((skill) => (
                        <li key={skill}>
                          <Badge variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </article>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-1/2" aria-hidden="true" />
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  )
}
