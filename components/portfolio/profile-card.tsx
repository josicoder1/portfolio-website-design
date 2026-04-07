"use client"

import { useState } from "react"
import Link from "next/link"
import { Github, Linkedin, Twitter, Instagram, Youtube } from "lucide-react"
import { UpworkIcon } from "@/components/icons/upwork-icon"

export default function ProfileCard() {
  const [imgError, setImgError] = useState(false)

  return (
    <section id="profile" className="py-28">
      <div className="mx-auto w-full px-4">
        <div className="mx-auto max-w-[1200px] border border-border rounded-xl bg-card/10 p-6">
          <div className="max-w-screen-xl mx-auto text-center px-8 pr-16 lg:pr-24">
              <div className="bg-card/10 rounded-2xl p-12 lg:p-16 shadow-none border border-border">
              <div className="flex flex-row items-center gap-16 lg:gap-24 xl:gap-32 flex-wrap">
                <div className="flex-shrink-0">
                  <div className="w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-xl bg-orange-500 flex items-center justify-center shadow-md overflow-hidden ring-8 ring-background/20">
                    {/* Use /my_photo.png; fallback to initials if image fails */}
                    {!imgError ? (
                      <img
                        src="/my_photo.png"
                        alt="Joseph Coder photo"
                        className="w-full h-full object-cover transform scale-105 transition-transform duration-700 hover:scale-110"
                        onError={() => setImgError(true)}
                      />
                    ) : (
                      <span className="text-7xl font-bold text-background">J</span>
                    )}
                  </div>
                </div>

                <div className="flex-1 text-left lg:text-left">
                  <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">Joseph Coder</h3>
                  <p className="mt-2 text-lg text-muted-foreground">Senior AI/ML Engineer & Tech Content Creator</p>

                  <p className="mt-4 text-sm text-muted-foreground max-w-[60ch]">
                    I build research-forward AI systems and create technical content that helps engineers ship faster. Currently focused on scalable model infra and interpretability tooling.
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <Link
                      href="https://github.com/josicoder1"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub (opens in new tab)"
                      className="px-4 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring inline-flex items-center gap-2"
                    >
                      <Github size={16} aria-hidden="true" />
                      GitHub
                    </Link>

                    <Link
                      href="https://linkedin.com/in/yoseph-tadesse-aa017837b"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn (opens in new tab)"
                      className="px-4 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring inline-flex items-center gap-2"
                    >
                      <Linkedin size={16} aria-hidden="true" />
                      LinkedIn
                    </Link>

                    <Link
                      href="https://www.upwork.com/freelancers/~01a8606a10fe7499cf?mp_source=share"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Upwork (opens in new tab)"
                      className="px-4 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring inline-flex items-center gap-2"
                    >
                      <UpworkIcon />
                      Upwork
                    </Link>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href="#"
                      aria-label="Twitter"
                      className="px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring inline-flex items-center gap-2"
                    >
                      <Twitter size={16} />
                      Twitter
                    </Link>
                    <Link
                      href="#"
                      aria-label="Instagram"
                      className="px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring inline-flex items-center gap-2"
                    >
                      <Instagram size={16} />
                      Instagram
                    </Link>
                    <Link
                      href="#"
                      aria-label="YouTube"
                      className="px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring inline-flex items-center gap-2"
                    >
                      <Youtube size={16} />
                      YouTube
                    </Link>
                    <Link
                      href="#"
                      aria-label="Hashnode"
                      className="px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring inline-flex items-center gap-2"
                    >
                      Hashnode
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
