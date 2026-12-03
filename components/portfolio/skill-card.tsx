"use client"

import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"

interface SkillCardProps {
  icon: LucideIcon
  name: string
  level?: string
  delay?: number
}

export function SkillCard({ icon: Icon, name, level, delay = 0 }: SkillCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ x: 4 }}
      className="group flex items-center gap-3 p-3.5 rounded-none bg-card/30 border border-border hover:border-primary/60 hover:bg-card/60 transition-all duration-300 focus-within:ring-1 focus-within:ring-ring"
      role="listitem"
    >
      <div
        className="p-2 rounded-none border border-border bg-background text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300"
        aria-hidden="true"
      >
        <Icon size={18} />
      </div>
      <div>
        <p className="font-medium text-foreground text-sm">{name}</p>
        {level && (
          <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
            <span className="sr-only">Proficiency level: </span>
            {level}
          </p>
        )}
      </div>
    </motion.div>
  )
}
