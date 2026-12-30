"use client"

import { ThemeContext } from "@/components/theme-provider"
import React, { useContext, useEffect, useRef, useState } from "react"

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!mq) return

    const update = () => setReduced(mq.matches)
    update()

    // Safari fallback
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", update)
      return () => mq.removeEventListener("change", update)
    }

    mq.addListener(update)
    return () => mq.removeListener(update)
  }, [])

  return reduced
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  alpha: number
  hue: "primary" | "accent" | "neutral"
}

export default function RtfBackground() {
  const reducedMotion = usePrefersReducedMotion()
  const { theme } = useContext(ThemeContext)
  const isDark = theme === "dark"

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const isDarkRef = useRef(isDark)
  const reducedRef = useRef(reducedMotion)
  const drawFrameRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    isDarkRef.current = isDark
    if (reducedRef.current) {
      drawFrameRef.current?.()
    }
  }, [isDark])

  useEffect(() => {
    reducedRef.current = reducedMotion
  }, [reducedMotion])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let rafId = 0
    const mouse = { x: -9999, y: -9999, active: false }

    const createParticles = (w: number, h: number): Particle[] => {
      const count = Math.min(72, Math.max(26, Math.floor((w * h) / 20000)))
      const palette: Particle["hue"][] = ["primary", "primary", "accent", "neutral", "neutral"]
      return Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 1.6 + 0.9,
        alpha: Math.random() * 0.45 + 0.25,
        hue: palette[i % palette.length],
      }))
    }

    let particles = createParticles(width, height)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      particles = createParticles(width, height)
    }

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      mouse.active = true
    }

    const onMouseLeave = () => {
      mouse.active = false
    }

    resize()

    const linkDistance = 135
    const mouseLinkDistance = 175

    const getColor = (hue: Particle["hue"], alpha: number, dark: boolean) => {
      if (hue === "primary") {
        return dark ? `rgba(96, 165, 250, ${alpha})` : `rgba(37, 99, 235, ${alpha})`
      }
      if (hue === "accent") {
        return dark ? `rgba(167, 139, 250, ${alpha})` : `rgba(124, 58, 237, ${alpha})`
      }
      return dark ? `rgba(226, 232, 240, ${alpha * 0.7})` : `rgba(51, 65, 85, ${alpha * 0.55})`
    }

    const drawFrame = () => {
      const dark = isDarkRef.current
      const reduce = reducedRef.current
      ctx.clearRect(0, 0, width, height)

      // Update positions
      if (!reduce) {
        for (const p of particles) {
          p.x += p.vx
          p.y += p.vy

          if (p.x < -10) p.x = width + 10
          else if (p.x > width + 10) p.x = -10
          if (p.y < -10) p.y = height + 10
          else if (p.y > height + 10) p.y = -10
        }
      }

      // Connecting lines between nearby particles
      ctx.lineWidth = 0.8
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i]
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.hypot(dx, dy)
          if (dist < linkDistance) {
            const strength = (1 - dist / linkDistance) * (dark ? 0.18 : 0.12)
            ctx.strokeStyle = dark
              ? `rgba(148, 163, 184, ${strength})`
              : `rgba(71, 85, 105, ${strength})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }

        // Subtle interactive lines to pointer
        if (mouse.active && !reduce) {
          const mdx = a.x - mouse.x
          const mdy = a.y - mouse.y
          const mdist = Math.hypot(mdx, mdy)
          if (mdist < mouseLinkDistance) {
            const strength = (1 - mdist / mouseLinkDistance) * (dark ? 0.35 : 0.22)
            ctx.strokeStyle = dark
              ? `rgba(96, 165, 250, ${strength})`
              : `rgba(37, 99, 235, ${strength})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.stroke()
          }
        }
      }

      // Draw particles
      for (const p of particles) {
        ctx.fillStyle = getColor(p.hue, p.alpha, dark)
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fill()
      }

      if (!reduce) {
        rafId = requestAnimationFrame(drawFrame)
      }
    }

    drawFrameRef.current = drawFrame
    drawFrame()

    window.addEventListener("resize", resize)
    window.addEventListener("mousemove", onMouseMove, { passive: true })
    window.addEventListener("mouseleave", onMouseLeave)

    return () => {
      cancelAnimationFrame(rafId)
      drawFrameRef.current = null
      window.removeEventListener("resize", resize)
      window.removeEventListener("mousemove", onMouseMove)
      window.removeEventListener("mouseleave", onMouseLeave)
    }
  }, [reducedMotion])

  const gridColor = isDark ? "rgba(255, 255, 255, 0.035)" : "rgba(15, 23, 42, 0.045)"

  return (
    <div
      aria-hidden
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      {/* Drifting Aurora Gradient Orbs */}
      <div
        className="bg-orb-1 absolute -top-[18vmax] -left-[12vmax] w-[58vmax] h-[58vmax] rounded-full blur-[90px]"
        style={{
          background: isDark
            ? "radial-gradient(circle, rgba(124,58,237,0.22) 0%, rgba(124,58,237,0) 70%)"
            : "radial-gradient(circle, rgba(79,70,229,0.18) 0%, rgba(79,70,229,0) 70%)",
        }}
      />
      <div
        className="bg-orb-2 absolute -bottom-[20vmax] -right-[12vmax] w-[56vmax] h-[56vmax] rounded-full blur-[100px]"
        style={{
          background: isDark
            ? "radial-gradient(circle, rgba(34,211,238,0.16) 0%, rgba(34,211,238,0) 70%)"
            : "radial-gradient(circle, rgba(8,145,178,0.15) 0%, rgba(8,145,178,0) 70%)",
        }}
      />
      <div
        className="bg-orb-3 absolute top-[10%] right-[12%] w-[42vmax] h-[42vmax] rounded-full blur-[95px]"
        style={{
          background: isDark
            ? "radial-gradient(circle, rgba(59,130,246,0.16) 0%, rgba(59,130,246,0) 70%)"
            : "radial-gradient(circle, rgba(59,130,246,0.12) 0%, rgba(59,130,246,0) 70%)",
        }}
      />
      <div
        className="bg-orb-4 absolute bottom-[12%] left-[10%] w-[38vmax] h-[38vmax] rounded-full blur-[95px]"
        style={{
          background: isDark
            ? "radial-gradient(circle, rgba(249,115,22,0.09) 0%, rgba(249,115,22,0) 70%)"
            : "radial-gradient(circle, rgba(245,158,11,0.09) 0%, rgba(245,158,11,0) 70%)",
        }}
      />

      {/* Subtle architectural grid overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(to right, ${gridColor} 1px, transparent 1px), linear-gradient(to bottom, ${gridColor} 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse at center, black 35%, transparent 85%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 35%, transparent 85%)",
        }}
      />

      {/* Interactive constellation particles */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  )
}
