"use client"

import Link from "next/link"
import { Github, Linkedin } from "lucide-react"
import { UpworkIcon } from "@/components/icons/upwork-icon"
import { motion } from "framer-motion"

const footerLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
]

const socialLinks = [
  { icon: Github, href: "https://github.com/josicoder1", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/yoseph-tadesse-aa017837b", label: "LinkedIn" },
  { icon: UpworkIcon, href: "https://www.upwork.com/freelancers/~01a8606a10fe7499cf?mp_source=share", label: "Upwork" },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <motion.footer
      className="py-12 border-t border-border"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      role="contentinfo"
    >
      <div className="container mx-auto px-8 sm:px-12 lg:px-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <Link
            href="/"
            className="font-mono text-lg font-bold text-primary hover:text-primary/80 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            aria-label="joseph | developer - Back to top"
          >
            Jo<span className="text-foreground">.</span>seph
          </Link>

          {/* Navigation */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center justify-center gap-6" role="list">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-mono text-xs capitalize text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring px-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social Links */}
          <nav aria-label="Social media links">
            <ul className="flex items-center gap-3" role="list">
              {socialLinks.map((social) => {
                const isExternal = social.href.startsWith("http")
                return (
                  <li key={social.label}>
                    <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
                      <Link
                        href={social.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="p-2.5 rounded-none border border-border text-muted-foreground hover:text-foreground hover:border-primary hover:text-primary transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring inline-flex"
                        aria-label={isExternal ? `${social.label} (opens in new tab)` : social.label}
                      >
                        <social.icon size={18} aria-hidden="true" />
                      </Link>
                    </motion.div>
                  </li>
                )
              })}
            </ul>
          </nav>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            <span aria-label={`Copyright ${currentYear}`}>&copy;</span> {currentYear} joseph | developer.
          </p>
        </div>
      </div>
    </motion.footer>
  )
}
