"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { motion, type Variants } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ProjectCard, type ProjectCardProps } from "./project-card"

const projects: ProjectCardProps[] = [
  {
    title: "ITAS Audit System",
    description:
      "A full-stack Tax Audit Management System for Ethiopia’s Ministry of Revenue. It manages the complete audit lifecycle—from annual planning and case assignment to audit execution, quality assurance, approvals, and final reporting.",
    tags: [
      "React 19",
      "Java 21",
      "Spring Boot 3.2.5",
      "Vite",
      "Tailwind CSS",
      "PostgreSQL",
      "Keycloak",
      "Docker",
    ],
    image: "/itas-audit.png",
    githubUrl: "https://github.com/josicoder1/itas-audit-system",
    liveUrl: "https://itas-audit-system.vercel.app/",
    featured: true,
    details: {
      overview:
        "A full-stack Tax Audit Management System for Ethiopia’s Ministry of Revenue. It manages the complete audit lifecycle—from annual planning and case assignment to audit execution, quality assurance, approvals, and final reporting.",
      techStack: [
        "React 19",
        "Java 21",
        "Spring Boot 3.2.5",
        "Vite",
        "Tailwind CSS",
        "PostgreSQL",
        "JPA / Hibernate",
        "Flyway",
        "Keycloak OAuth2 / JWT",
        "Docker",
        "JUnit & Testcontainers",
        "Server-Sent Events (SSE)",
        "OpenAPI / Swagger",
      ],
      capabilities: [
        "Annual audit planning and regional allocation",
        "Tax audit case creation, routing, and hand-off",
        "Desk, Comprehensive, Transfer Pricing, Issue, and Joint Audits",
        "Review committee workflows and voting",
        "Auditor and team-leader assignment",
        "Evidence, findings, working papers, and audit reports",
        "Quality assurance review",
        "Role-based access control (RBAC)",
        "Notifications and Server-Sent Events for live updates",
        "REST API with Swagger/OpenAPI documentation",
        "Mock development mode and production Keycloak security",
      ],
      structure: [
        {
          name: "backend/bs-taxaudit-core-server",
          description: "Spring Boot REST API with modular layered architecture (API, application, domain, persistence, infrastructure)",
        },
        {
          name: "frontend/back-office-ui",
          description: "React back-office application with responsive dashboards and committee review workflows",
        },
        {
          name: "frontend/taxpayer-portal-ui",
          description: "Taxpayer portal interface for filing submissions and tracking",
        },
        {
          name: "deployment/",
          description: "PostgreSQL database migrations and Docker compose deployment scripts",
        },
      ],
      architecture:
        "The React frontend communicates with the Spring Boot API over HTTP/JSON. The backend uses layered architecture with API, application, domain, persistence, infrastructure, and external-engine adapter modules. PostgreSQL stores audit cases, users, workflows, organizational data, and audit history.",
    },
  },
  {
    title: "invoice-flow",
    description:
      "A full-stack Invoice & Proposal Generator SaaS built with React, React Router, and Spring Boot! Create and send professional invoices and proposals, let clients accept and e-sign proposals via public links, track payments, and get paid online with Stripe — all built for freelancers and small businesses to run their entire billing workflow.",
    tags: ["React", "TypeScript", "Tailwind", "Java", "Spring Boot", "PostgreSQL", "Stripe"],
    image: "/invoice-flow.png",
    githubUrl: "https://github.com/josicoder1/InvoiceFlow",
    featured: true,
  },
  {
    title: "ai-resume-analyze",
    description:
      "Build an AI-powered Resume Analyzer with React, React Router, and Puter.js! Create job listings, upload candidate resumes, and use AI to automatically evaluate and match resumes to job requirements.",
    tags: ["TypeScript", "React", "Tailwind", "Junie Ai"],
    image: "/ai1.png",
    githubUrl: "https://github.com/josicoder1/ai-resume-analyzer",
    liveUrl: "https://ai-resume-analyzer-215r-2efsgzc1x-jsphtadesse-8293s-projects.vercel.app",
    featured: true,
  },
  {
    title: "PharmaCare",
    description:
      "Web-based pharmacy inventory, purchasing, FEFO batch tracking, counter POS sales, returns, stocktake, and reporting system built with ASP.NET Core Web API (.NET 8), React, TypeScript, and Microsoft SQL Server.",
    tags: ["React 18", "TypeScript", "Vite", "ASP.NET Core", ".NET 8", "EF Core", "SQL Server"],
    image: "/pharmacare.png",
    githubUrl: "https://github.com/josicoder1/pharmacy-inventory-sales-management-system",
    details: {
      overview:
        "A full-stack Pharmacy Inventory & Sales Management System (PharmaCare) covering purchasing, FEFO (First-Expired, First-Out) batch allocation, counter POS sales, returns, stocktake, and role-based audit reporting.",
      techStack: [
        "React 18",
        "TypeScript",
        "React Router",
        "Vite",
        "ASP.NET Core Web API (.NET 8)",
        "Entity Framework Core",
        "Microsoft SQL Server",
        "JWT Authentication",
        "Swagger / OpenAPI",
      ],
      capabilities: [
        "Transactional FEFO batch allocation and expiry tracking",
        "Counter POS sales with VAT calculation, prescription validation, and discount approval",
        "Purchase orders, approval workflows, and stock receiving",
        "Stock adjustments, physical stocktake, and movement history",
        "Sales cancellations, returns, and automated stock alerts",
        "Role-based access control (RBAC) and audit logging",
      ],
      structure: [
        {
          name: "backend/PharmaCare.API",
          description: "ASP.NET Core (.NET 8) REST API with EF Core, JWT auth, and Swagger documentation",
        },
        {
          name: "frontend/",
          description: "React 18 + TypeScript + Vite SPA for inventory, purchasing, POS, and reporting",
        },
      ],
      architecture:
        "The React + TypeScript frontend communicates with the ASP.NET Core (.NET 8) Web API over HTTP/JSON. Entity Framework Core manages a 24-table Microsoft SQL Server schema with transactional FEFO inventory allocation and role-based audit trails.",
    },
  },
  {
    title: "FinSight Finance Dashboard",
    description:
      "Real-time financial analytics dashboard with interactive charts, portfolio tracking, and market insights. Currently under active development.",
    tags: ["React", "D3.js", "Node.js", "WebSocket"],
    githubUrl: "https://github.com/josicoder1/FinSight-Finance-Dashboard",
    status: "Under Development",
  },
  {
    title: "Social Media API",
    description:
      "RESTful API for a social media platform with authentication, posts, comments, and real-time notifications.",
    tags: ["Node.js", "Express", "PostgreSQL", "Redis"],
    githubUrl: "https://github.com",
    status: "Under Development",
  },
]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants: Variants = {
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
      className="py-24 border-b border-border bg-card/10"
      aria-labelledby="projects-heading"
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
            Selected Work
          </p>
          <h2
            id="projects-heading"
            className="font-mono text-3xl md:text-4xl font-bold text-primary mb-6 text-balance"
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
