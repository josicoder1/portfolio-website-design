"use client"

import Link from "next/link"
import { ExternalLink, Github, Info, Layers, CheckCircle2, FolderGit2, Cpu } from "lucide-react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"

export interface ProjectDetails {
  overview?: string
  capabilities?: string[]
  architecture?: string
  structure?: { name: string; description: string }[]
  techStack?: string[]
}

export interface ProjectCardProps {
  title: string
  description: string
  image?: string
  tags: string[]
  githubUrl?: string
  liveUrl?: string
  featured?: boolean
  status?: string
  details?: ProjectDetails
}

export function ProjectCard({
  title,
  description,
  image,
  tags,
  githubUrl,
  liveUrl,
  featured = false,
  status,
  details,
}: ProjectCardProps) {
  return (
    <Dialog>
      <motion.article
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className={`group relative overflow-hidden rounded-none bg-card/30 border border-border hover:border-primary/60 transition-colors duration-300 flex flex-col justify-between ${
          featured ? "md:col-span-2" : ""
        }`}
        aria-labelledby={`project-${title.toLowerCase().replace(/\s+/g, "-")}`}
      >
        <div>
          {/* Image or Placeholder */}
          <div className="relative aspect-video bg-gradient-to-br from-primary/10 to-accent/10 border-b border-border overflow-hidden">
            {image ? (
              <img
                src={image}
                alt={title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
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
              className="absolute inset-0 bg-background/70 backdrop-blur-[2px] flex items-center justify-center gap-3 p-4 flex-wrap"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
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
              {details && (
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" className="bg-background/80 hover:bg-background">
                    <Info size={16} className="mr-2" aria-hidden="true" />
                    Details
                  </Button>
                </DialogTrigger>
              )}
            </motion.div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <h3
                id={`project-${title.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors"
              >
                {title}
              </h3>
              {featured && (
                <Badge variant="outline" className="text-[10px] font-mono border-primary/40 text-primary shrink-0">
                  FEATURED
                </Badge>
              )}
              {status && (
                <Badge variant="outline" className="text-[10px] font-mono border-amber-500/40 text-amber-500 shrink-0 uppercase">
                  {status}
                </Badge>
              )}
            </div>

            <p className="text-muted-foreground text-sm leading-relaxed text-pretty">
              {description}
            </p>

            {details && (
              <DialogTrigger asChild>
                <button
                  type="button"
                  className="text-xs font-mono text-primary flex items-center gap-1.5 hover:underline cursor-pointer pt-1 text-left"
                >
                  <Info size={13} />
                  View architecture, capabilities & modules →
                </button>
              </DialogTrigger>
            )}
          </div>
        </div>

        <div className="p-6 pt-0 space-y-4">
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

          {/* Mobile direct links */}
          <div className="flex sm:hidden items-center gap-3 pt-2 border-t border-border/50">
            {liveUrl && (
              <Link
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-primary font-medium flex items-center gap-1"
              >
                <ExternalLink size={12} /> Live Demo
              </Link>
            )}
            {githubUrl && (
              <Link
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-muted-foreground hover:text-foreground font-medium flex items-center gap-1"
              >
                <Github size={12} /> GitHub
              </Link>
            )}
          </div>
        </div>

        {/* Keyboard accessible links for screen readers */}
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

      {/* Details Dialog */}
      {details && (
        <DialogContent className="max-w-3xl max-h-[90vh] p-0 overflow-hidden flex flex-col bg-background/95 backdrop-blur-md border-border">
          <DialogHeader className="p-6 pb-4 border-b border-border">
            <div className="flex items-center justify-between gap-3 pr-8">
              <DialogTitle className="text-2xl font-bold text-foreground">
                {title}
              </DialogTitle>
              {featured && (
                <Badge variant="default" className="text-xs">
                  Enterprise System
                </Badge>
              )}
            </div>
            <DialogDescription className="text-sm text-muted-foreground mt-1 text-pretty">
              {details.overview || description}
            </DialogDescription>
          </DialogHeader>

          <ScrollArea className="flex-1 p-6 max-h-[calc(90vh-170px)] overflow-y-auto">
            <div className="space-y-6 text-sm">
              {image && (
                <div className="relative aspect-video rounded-md overflow-hidden border border-border">
                  <img src={image} alt={title} className="w-full h-full object-cover" />
                </div>
              )}

              {details.architecture && (
                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground flex items-center gap-2 text-base">
                    <Layers className="h-4 w-4 text-primary" />
                    Architecture & Design
                  </h4>
                  <p className="text-muted-foreground leading-relaxed bg-muted/30 p-3.5 rounded-md border border-border">
                    {details.architecture}
                  </p>
                </div>
              )}

              {details.capabilities && details.capabilities.length > 0 && (
                <div className="space-y-2.5">
                  <h4 className="font-semibold text-foreground flex items-center gap-2 text-base">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    Main Capabilities
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {details.capabilities.map((cap, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 p-2.5 rounded bg-muted/20 border border-border/50 text-xs text-foreground/90 leading-relaxed"
                      >
                        <span className="text-primary font-bold">✓</span>
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {details.structure && details.structure.length > 0 && (
                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground flex items-center gap-2 text-base">
                    <FolderGit2 className="h-4 w-4 text-primary" />
                    Project Structure & Modules
                  </h4>
                  <div className="space-y-2 font-mono text-xs">
                    {details.structure.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded bg-card/60 border border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
                      >
                        <span className="text-primary font-semibold">{item.name}</span>
                        <span className="text-muted-foreground font-sans text-xs">{item.description}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {details.techStack && details.techStack.length > 0 && (
                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground flex items-center gap-2 text-base">
                    <Cpu className="h-4 w-4 text-primary" />
                    Full Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {details.techStack.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs bg-muted/40">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          <DialogFooter className="p-4 border-t border-border bg-muted/20 flex flex-row items-center justify-between sm:justify-between gap-2">
            <span className="text-xs text-muted-foreground font-mono">
              Live & Open Source
            </span>
            <div className="flex items-center gap-2">
              {githubUrl && (
                <Button asChild variant="outline" size="sm">
                  <Link href={githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" />
                    GitHub
                  </Link>
                </Button>
              )}
              {liveUrl && (
                <Button asChild size="sm">
                  <Link href={liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Live Demo
                  </Link>
                </Button>
              )}
            </div>
          </DialogFooter>
        </DialogContent>
      )}
    </Dialog>
  )
}
