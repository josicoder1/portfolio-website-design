"use client"

import { Code2, Palette, Zap } from "lucide-react"
import { motion } from "framer-motion"

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable, scalable code with best practices and modern patterns.",
  },
  {
    icon: Palette,
    title: "Design-Focused",
    description: "Creating visually appealing interfaces with attention to detail and UX.",
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Building fast, optimized applications that deliver great user experiences.",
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

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 border-b border-border bg-card/10"
      aria-labelledby="about-heading"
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
            About Me
          </p>
          <h2
            id="about-heading"
            className="font-mono text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance"
          >
            Passionate about building digital products
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-muted-foreground leading-relaxed text-pretty">
              I&apos;m a Full-Stack Developer. I specialize in React, Node.js, Spring Boot, and MongoDB,
              with a strong focus on creating intuitive user experiences.
            </p>
            <p className="text-muted-foreground leading-relaxed text-pretty">
              I bridge the gap between imagination and reality. 
              As a developer specializing in the React ecosystem, 
              I focus on crafting clean, intentional digital experiences. 
              I believe that every line of code should serve a purpose and every pixel should have a place.
            </p>
            <p className="text-muted-foreground leading-relaxed text-pretty">
              Technology is most powerful when it’s invisible. 
              I’m a developer dedicated to building software that feels natural to the user. 
              By merging modern React patterns with empathetic design, 
              I create digital solutions that solve real-world problems and make the web a more accessible place.
            </p>

            {/* Quick Stats */}
            <motion.div
              className="grid grid-cols-1 gap-4 pt-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div variants={itemVariants} className="text-center p-5 rounded-none border border-border bg-card/20">
                <p className="text-3xl font-mono font-bold text-primary">5th Year</p>
                <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mt-1">Student</p>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Highlights */}
          <motion.div
            className="space-y-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {highlights.map((item) => (
              <motion.article
                key={item.title}
                variants={itemVariants}
                className="group p-6 rounded-none bg-card/20 border border-border hover:border-primary/60 transition-all duration-300 focus-within:ring-1 focus-within:ring-ring"
                tabIndex={0}
                aria-label={`${item.title}: ${item.description}`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="p-3 rounded-none border border-border bg-background text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300"
                    aria-hidden="true"
                  >
                    <item.icon size={22} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1 text-base">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground text-pretty leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
