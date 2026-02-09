"use client"

import Link from "next/link"
import { ExternalLink, Github } from "lucide-react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface ProjectCardProps {
  title: string
  description: string
  image?: string
  tags: string[]
  githubUrl?: string
  liveUrl?: string
  featured?: boolean
}

export function ProjectCard({
  title,
  description,
  image,
  tags,
  githubUrl,
  liveUrl,
  featured = false,
}: ProjectCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={`group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors duration-300 ${
        featured ? "md:col-span-2" : ""
      }`}
      aria-labelledby={`project-${title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      {/* Image or Placeholder */}
      <div className="relative aspect-video bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.span
              className="text-4xl font-bold text-primary/30"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.5 }}
              aria-hidden="true"
            >
              {title.slice(0, 2).toUpperCase()}
            </motion.span>
          </div>
        )}

        <motion.div
          className="absolute inset-0 bg-background/60 flex items-center justify-center gap-4"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {githubUrl && (
            <Button asChild variant="secondary" size="sm">
              <Link
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${title} source code on GitHub (opens in new tab)`}
              >
                <Github size={16} className="mr-2" aria-hidden="true" />
                Code
              </Link>
            </Button>
          )}
          {liveUrl && (
            <Button asChild size="sm">
              <Link
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${title} live demo (opens in new tab)`}
              >
                <ExternalLink size={16} className="mr-2" aria-hidden="true" />
                Live Demo
              </Link>
            </Button>
          )}
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <h3
          id={`project-${title.toLowerCase().replace(/\s+/g, "-")}`}
          className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors"
        >
          {title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed text-pretty">
          {description}
        </p>
        <div className="flex flex-wrap gap-2 pt-2" role="list" aria-label="Technologies used">
          {tags.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="text-xs font-medium"
              role="listitem"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      {/* Keyboard accessible links at the bottom */}
      <div className="sr-only">
        {githubUrl && (
          <Link href={githubUrl} target="_blank" rel="noopener noreferrer">
            View {title} on GitHub
          </Link>
        )}
        {liveUrl && (
          <Link href={liveUrl} target="_blank" rel="noopener noreferrer">
            View {title} live demo
          </Link>
        )}
      </div>
    </motion.article>
  )
}
