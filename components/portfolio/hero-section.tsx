"use client"

import Link from "next/link"
import { ArrowRight, ArrowDown, Github, Linkedin } from "lucide-react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { UpworkIcon } from "@/components/icons/upwork-icon"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.4, 0.25, 1],
    },
  },
}

const letterVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: i * 0.03,
      ease: [0.25, 0.4, 0.25, 1],
    },
  }),
}

const navItems = [
  { label: "ABOUT", href: "#about" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "PROJECTS", href: "#projects" },
]

const socialLinks = [
  { icon: Github, href: "https://github.com/josicoder1", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/yoseph-tadesse-aa017837b", label: "LinkedIn" },
  { icon: UpworkIcon, href: "https://www.upwork.com/freelancers/~01a8606a10fe7499cf?mp_source=share", label: "Upwork" },
]

export function HeroSection() {
  const name = "Joseph"
  const title = "Full-Stack Developer"

  return (
    <section
      id="main-content"
      className="relative min-h-screen border-b border-border bg-card/10 flex flex-col justify-between pt-20 pb-5 sm:pt-24 sm:pb-10 lg:pt-28 lg:pb-10"
      aria-labelledby="hero-heading"
    >
      <div className="relative z-10 container mx-auto px-8 sm:px-12 lg:px-16 my-auto">
          <div className="grid lg:grid-cols-[340px_1fr] items-stretch">
          {/* Left Column - Sticky Navigation */}
          <motion.div
            className="hidden lg:flex flex-col justify-between py-8 pr-8 lg:py-12 lg:pr-12 border-r border-border"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <div className="space-y-12">
              {/* Name and Title */}
              <div className="space-y-2">
                <h2 className="font-mono text-3xl font-bold tracking-tight text-primary">
                  {name}
                </h2>
                <p className="font-mono text-sm text-muted-foreground font-medium">{title}</p>
                <p className="text-sm text-muted-foreground leading-relaxed pt-4 max-w-[240px]">
                  I build accessible, pixel-perfect digital experiences for the web.
                </p>
              </div>

              {/* Navigation */}
              <nav aria-label="Page sections">
                <ul className="space-y-4">
                  {navItems.map((item, index) => (
                    <motion.li
                      key={item.label}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                    >
                      <Link
                        href={item.href}
                        className="group flex items-center gap-4 text-xs font-medium tracking-widest text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <span className="w-8 h-px bg-muted-foreground group-hover:w-16 group-hover:bg-foreground transition-all duration-300" />
                        {item.label}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Social Links */}
            <motion.nav
              aria-label="Social media links"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <ul className="flex gap-3">
                {socialLinks.map((social) => {
                  const isExternal = social.href.startsWith("http")
                  return (
                    <li key={social.label}>
                      <Link
                        href={social.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="text-muted-foreground hover:text-foreground transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring border border-border p-2.5 rounded-none hover:border-primary hover:text-primary inline-flex"
                        aria-label={isExternal ? `${social.label} (opens in new tab)` : social.label}
                      >
                        <social.icon size={18} aria-hidden="true" />
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </motion.nav>
          </motion.div>

          {/* Right Column - Main Content */}
          <div className="flex flex-col items-center justify-center h-full w-full lg:pl-12">
            <motion.div
              className="w-full h-full flex flex-col justify-center"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Mobile Header */}
              <motion.div variants={itemVariants} className="lg:hidden mb-3.5 sm:mb-8 space-y-1">
                <h2 className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-primary">
                  {name}
                </h2>
                <p className="font-mono text-sm text-muted-foreground font-medium">{title}</p>
              </motion.div>

                {/* Main Heading with Letter Animation */}
              <div className="space-y-3 sm:space-y-6 lg:space-y-8 w-full">
                <motion.h1
                  id="hero-heading"
                  className="sr-only"
                >
                  {name} - {title}
                </motion.h1>

                <div aria-hidden="true">
                  <motion.p
                    variants={itemVariants}
                    className="text-muted-foreground text-sm sm:text-base lg:text-lg leading-normal sm:leading-relaxed"
                  >
                    I&apos;m a developer passionate about crafting{" "}
                    <span className="text-primary font-semibold">accessible</span>,{" "}
                    <span className="text-primary font-semibold">pixel-perfect</span> user
                    interfaces that blend thoughtful design with robust engineering. My
                    favorite work lies at the intersection of design and development,
                    creating experiences that not only look great but are meticulously
                    built for{" "}
                    <span className="text-primary font-semibold">performance</span> and{" "}
                    <span className="text-primary font-semibold">usability</span>.
                  </motion.p>
                </div>

                <motion.p variants={itemVariants} className="text-muted-foreground text-sm sm:text-base lg:text-lg leading-normal sm:leading-relaxed">
                  I am a Junior <span className="text-primary font-semibold">Backend Developer</span> focused on building the robust foundations that power 
                  modern web applications. Currently, I am engineering scalable server-side solutions using{" "}
                  <span className="text-primary font-semibold">Node.js, Express, Spring Boot, and MongoDB</span>. 
                  I specialize in designing <span className="text-primary font-semibold">RESTful, Graphql APIs and optimizing database schemas</span> to ensure 
                  data is served securely and efficiently.
                </motion.p>

                <motion.p variants={itemVariants} className="text-muted-foreground text-sm sm:text-base lg:text-lg leading-normal sm:leading-relaxed">
                  My approach centers on <span className="text-primary font-semibold">performance and reliability</span>. I enjoy solving complex 
                  problems behind the scenes—from implementing <span className="text-primary font-semibold">JWT authentication</span>{" "}
                  to architecting <span className="text-primary font-semibold">relational databases</span>. 
                  I am currently seeking my first professional role to help a team build 
                  secure, high-performance systems.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div variants={itemVariants} className="flex flex-wrap gap-3 sm:gap-4 pt-2 sm:pt-4">
                  <Button asChild size="lg" className="group">
                    <Link href="#projects">
                      View My Work
                      <ArrowRight
                        className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="bg-transparent">
                    <Link href="#contact">Get In Touch</Link>
                  </Button>
                </motion.div>

                {/* Mobile Social Links */}
                <motion.div variants={itemVariants} className="lg:hidden pt-1.5 sm:pt-6">
                  <nav aria-label="Social media links">
                    <ul className="flex gap-3">
                      {socialLinks.map((social) => {
                        const isExternal = social.href.startsWith("http")
                        return (
                          <li key={social.label}>
                            <Link
                              href={social.href}
                              target={isExternal ? "_blank" : undefined}
                              rel={isExternal ? "noopener noreferrer" : undefined}
                              className="text-muted-foreground hover:text-foreground transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring border border-border p-2.5 rounded-none hover:border-primary hover:text-primary inline-flex"
                              aria-label={isExternal ? `${social.label} (opens in new tab)` : social.label}
                            >
                              <social.icon size={20} aria-hidden="true" />
                            </Link>
                          </li>
                        )
                      })}
                    </ul>
                  </nav>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="mt-12 pt-2 hidden md:flex flex-col items-center justify-center gap-2"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
