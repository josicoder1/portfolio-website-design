"use client"

import { ThemeContext } from "@/components/theme-provider"
import React, { useContext, useEffect, useState } from "react"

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

export default function RtfBackground() {
  const reducedMotion = usePrefersReducedMotion()
  const { theme } = useContext(ThemeContext)
  const isDark = theme === "dark"

  const gradient = isDark
    ? "radial-gradient(circle at 15% 20%, rgba(124,58,237,0.18), transparent 45%), radial-gradient(circle at 75% 60%, rgba(34,211,238,0.12), transparent 50%), radial-gradient(circle at 55% 10%, rgba(249,115,22,0.08), transparent 55%)"
    : "radial-gradient(circle at 15% 20%, rgba(79,70,229,0.20), transparent 42%), radial-gradient(circle at 75% 60%, rgba(8,145,178,0.16), transparent 48%), radial-gradient(circle at 55% 10%, rgba(245,158,11,0.10), transparent 55%)"

  return (
    <div
      aria-hidden
      style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden" }}
    >
      {/* Theme-aware gradient fallback (and also looks good behind the iframe). */}
      <div style={{ position: "absolute", inset: 0, background: gradient, zIndex: 0 }} />

      {/* 3D iframe disabled — hidden per user request. */}
    </div>
  )
}
