"use client"

import React, { useRef, useState } from "react"
import Link from "next/link"
import { Github, Linkedin, Loader2, MapPin, Send } from "lucide-react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { UpworkIcon } from "@/components/icons/upwork-icon" // Import UpworkIcon
import { FORMSUBMIT_ENDPOINT } from "@/lib/contact"

const socialLinks = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/josicoder1",
    username: "@josicoder1",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com/in/yoseph-tadesse-aa017837b",
    username: "in/joseph",
  },
  {
    icon: UpworkIcon,
    label: "Upwork",
    href: "https://www.upwork.com/freelancers/~01a8606a10fe7499cf?mp_source=share",
    username: "Yoseph T.",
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
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [honey, setHoney] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const statusTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const scheduleStatusReset = () => {
    if (statusTimerRef.current) clearTimeout(statusTimerRef.current)
    statusTimerRef.current = setTimeout(() => setSubmitStatus("idle"), 5000)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (honey) {
      setSubmitStatus("success")
      setFormData({ name: "", email: "", message: "" })
      scheduleStatusReset()
      return
    }

    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Message from ${formData.name || formData.email}`,
          _replyto: formData.email,
        }),
      })

      const data = await response.json().catch(() => null)
      const isSuccess = response.ok && (data?.success === true || data?.success === "true")

      if (!isSuccess) {
        throw new Error("Submission failed")
      }

      setSubmitStatus("success")
      setFormData({ name: "", email: "", message: "" })
      scheduleStatusReset()
    } catch {
      setSubmitStatus("error")
      scheduleStatusReset()
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      id="contact"
      className="py-24 border-b border-border bg-card/10"
      aria-labelledby="contact-heading"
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
            Get in Touch
          </p>
          <h2
            id="contact-heading"
            className="font-mono text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance"
          >
            Let&apos;s work together
          </h2>
          <p className="text-muted-foreground text-pretty">
            Have a project in mind or just want to chat? Feel free to reach out.
            I&apos;m always open to discussing new opportunities.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            className="space-y-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="flex items-center gap-4">
                <div
                  className="p-3 rounded-none border border-border bg-background text-primary"
                  aria-hidden="true"
                >
                  <MapPin size={22} />
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Location</p>
                  <p className="text-foreground text-sm font-mono">Addis Abeba, ET</p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="pt-6 border-t border-border">
              <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-4">
                Connect with me
              </p>
              <nav aria-label="Social media profiles">
                <ul className="space-y-3" role="list">
                  {socialLinks.map((social) => (
                    <li key={social.label}>
                      <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                        <Link
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-4 p-3 rounded-none bg-card/20 border border-border hover:border-primary/60 transition-colors group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                          aria-label={`${social.label}: ${social.username} (opens in new tab)`}
                        >
                          <div
                            className="p-2 rounded-none border border-border bg-background text-muted-foreground group-hover:text-primary transition-colors"
                            aria-hidden="true"
                          >
                            <social.icon size={18} />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              {social.label}
                            </p>
                            <p className="text-xs font-mono text-muted-foreground">
                              {social.username}
                            </p>
                          </div>
                        </Link>
                      </motion.div>
                    </li>
                  ))}
                </ul>
              </nav>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <form onSubmit={handleSubmit} className="space-y-6" aria-label="Contact form">
              <input
                type="text"
                name="_honey"
                value={honey}
                onChange={(e) => setHoney(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                  className="bg-background"
                  aria-required="true"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                  className="bg-background"
                  aria-required="true"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Tell me about your project..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  required
                  rows={5}
                  className="bg-background resize-none"
                  aria-required="true"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
                aria-describedby={submitStatus !== "idle" ? "form-status" : undefined}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="ml-2 h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </Button>

              {/* Form status messages */}
              {submitStatus === "success" && (
                <motion.p
                  id="form-status"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-center text-green-600 dark:text-green-400"
                  role="status"
                  aria-live="polite"
                >
                  Message sent successfully! I&apos;ll get back to you soon.
                </motion.p>
              )}

              {submitStatus === "error" && (
                <motion.p
                  id="form-status"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-center text-destructive"
                  role="alert"
                >
                  Something went wrong. Please try again.
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
