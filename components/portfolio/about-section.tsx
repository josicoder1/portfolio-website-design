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
      className="py-24 bg-card/50"
      aria-labelledby="about-heading"
    >
      <div className="container mx-auto px-6">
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
            className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance"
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
              I&apos;m a Full-Stack Developer. I specialize in React, Node.js, and MongoDb,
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
              className="grid grid-cols-3 gap-4 pt-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div variants={itemVariants} className="text-center p-4 rounded-xl bg-secondary/50">
                <p className="text-2xl md:text-3xl font-bold text-primary">2+</p>
                <p className="text-sm text-muted-foreground">Years Exp. on Studying</p>
              </motion.div>
              <motion.div variants={itemVariants} className="text-center p-4 rounded-xl bg-secondary/50">
                <p className="text-2xl md:text-3xl font-bold text-primary">20+</p>
                <p className="text-sm text-muted-foreground">Projects</p>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Highlights */}
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {highlights.map((item) => (
              <motion.article
                key={item.title}
                variants={itemVariants}
                className="group p-6 rounded-xl bg-background border border-border hover:border-primary/50 transition-all duration-300 focus-within:ring-2 focus-within:ring-ring"
                tabIndex={0}
                aria-label={`${item.title}: ${item.description}`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300"
                    aria-hidden="true"
                  >
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground text-pretty">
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
