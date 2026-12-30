"use client"

import { useState } from "react"
import Link from "next/link"
import { Github, Linkedin } from "lucide-react"
import { UpworkIcon } from "@/components/icons/upwork-icon"

export default function ProfileCard() {
  const [imgError, setImgError] = useState(false)

  return (
    <section id="profile" className="py-20 border-b border-border bg-card/5">
      <div className="container mx-auto px-8 sm:px-12 lg:px-16 max-w-5xl">
        <div className="relative border border-border bg-card/20 backdrop-blur-xs p-6 md:p-10">
          {/* Decorative Sharp Corner Accents */}
          <div className="absolute -top-[1px] -left-[1px] w-3 h-3 border-t-2 border-l-2 border-primary" />
          <div className="absolute -top-[1px] -right-[1px] w-3 h-3 border-t-2 border-r-2 border-primary" />
          <div className="absolute -bottom-[1px] -left-[1px] w-3 h-3 border-b-2 border-l-2 border-primary" />
          <div className="absolute -bottom-[1px] -right-[1px] w-3 h-3 border-b-2 border-r-2 border-primary" />

          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">
            {/* Sharp Image Frame */}
            <div className="flex-shrink-0">
              <div className="w-56 h-56 md:w-64 md:h-64 border border-border bg-card/40 relative overflow-hidden group">
                {!imgError ? (
                  <img
                    src="/my_photo.png"
                    alt="Joseph Coder"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-muted text-4xl font-mono font-bold text-foreground">
                    JC
                  </div>
                )}
                {/* Image overlay corner crosshair */}
                <div className="absolute top-2 left-2 text-[10px] font-mono text-primary/70 tracking-widest bg-background/80 px-1 border border-border">
                  DEV.01
                </div>
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-border pb-4 mb-4">
                <div>
                  <h3 className="font-mono text-2xl md:text-3xl font-bold tracking-tight text-foreground uppercase">
                    Joseph Coder
                  </h3>
                  <p className="text-xs font-mono tracking-widest text-primary uppercase mt-1">
                    Software Engineer & Full-Stack Developer
                  </p>
                </div>
                <div className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1 border border-border text-[11px] font-mono text-muted-foreground self-start md:self-auto">
                  <span className="w-2 h-2 bg-emerald-500 rounded-none inline-block animate-pulse" />
                  AVAILABLE FOR WORK
                </div>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
                I build clean, robust, and functional web applications with scalable backend logic and
                modern frontend interfaces. Focused on software craft, performance, and intentional engineering.
              </p>

              {/* Sharp Action Links */}
              <div className="mt-6 flex flex-wrap gap-3 justify-center md:justify-start">
                <Link
                  href="https://github.com/josicoder1"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub (opens in new tab)"
                  className="px-4 py-2 border border-border hover:border-primary hover:bg-secondary/50 text-xs font-mono uppercase tracking-wider text-foreground transition-all inline-flex items-center gap-2.5"
                >
                  <Github size={15} aria-hidden="true" />
                  GitHub
                </Link>

                <Link
                  href="https://linkedin.com/in/yoseph-tadesse-aa017837b"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn (opens in new tab)"
                  className="px-4 py-2 border border-border hover:border-primary hover:bg-secondary/50 text-xs font-mono uppercase tracking-wider text-foreground transition-all inline-flex items-center gap-2.5"
                >
                  <Linkedin size={15} aria-hidden="true" />
                  LinkedIn
                </Link>

                <Link
                  href="https://www.upwork.com/freelancers/~01a8606a10fe7499cf?mp_source=share"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Upwork (opens in new tab)"
                  className="px-4 py-2 border border-border hover:border-primary hover:bg-secondary/50 text-xs font-mono uppercase tracking-wider text-foreground transition-all inline-flex items-center gap-2.5"
                >
                  <UpworkIcon />
                  Upwork
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
