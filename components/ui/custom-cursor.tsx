"use client"

import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

const INTERACTIVE_SELECTOR = 'a, button, input, textarea, select, summary, label[for], [role="button"]'

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [isMouseDown, setIsMouseDown] = useState(false)

  // Inner dot tracks pointer instantly
  const dotX = useMotionValue(-100)
  const dotY = useMotionValue(-100)

  // Outer circle tracks with smooth spring lag (matching Amanuel portfolio feel)
  const rawOuterX = useMotionValue(-100)
  const rawOuterY = useMotionValue(-100)
  const outerX = useSpring(rawOuterX, { stiffness: 450, damping: 32, mass: 0.45 })
  const outerY = useSpring(rawOuterY, { stiffness: 450, damping: 32, mass: 0.45 })

  useEffect(() => {
    const finePointer = window.matchMedia?.("(pointer: fine)")
    if (!finePointer) return

    const updateEnabled = () => setEnabled(finePointer.matches)
    updateEnabled()

    if (typeof finePointer.addEventListener === "function") {
      finePointer.addEventListener("change", updateEnabled)
      return () => finePointer.removeEventListener("change", updateEnabled)
    }

    finePointer.addListener(updateEnabled)
    return () => finePointer.removeListener(updateEnabled)
  }, [])

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove("custom-cursor-active")
      return
    }

    document.body.classList.add("custom-cursor-active")

    const updateHoverState = (target: EventTarget | null) => {
      const el = target instanceof Element ? target : null
      setIsHovering(Boolean(el?.closest?.(INTERACTIVE_SELECTOR)))
    }

    const handleMouseMove = (e: MouseEvent) => {
      dotX.set(e.clientX - 4)
      dotY.set(e.clientY - 4)
      rawOuterX.set(e.clientX - 16)
      rawOuterY.set(e.clientY - 16)
      updateHoverState(e.target)
      setIsVisible(true)
    }

    const handleMouseOver = (e: MouseEvent) => {
      updateHoverState(e.target)
    }

    const handleMouseDown = () => setIsMouseDown(true)
    const handleMouseUp = () => setIsMouseDown(false)
    const handleMouseLeave = () => setIsVisible(false)
    const handleMouseEnter = () => setIsVisible(true)

    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    window.addEventListener("mouseover", handleMouseOver, { passive: true })
    window.addEventListener("mousedown", handleMouseDown, { passive: true })
    window.addEventListener("mouseup", handleMouseUp, { passive: true })
    document.addEventListener("mouseleave", handleMouseLeave)
    document.addEventListener("mouseenter", handleMouseEnter)

    return () => {
      document.body.classList.remove("custom-cursor-active")
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mouseover", handleMouseOver)
      window.removeEventListener("mousedown", handleMouseDown)
      window.removeEventListener("mouseup", handleMouseUp)
      document.removeEventListener("mouseleave", handleMouseLeave)
      document.removeEventListener("mouseenter", handleMouseEnter)
    }
  }, [enabled, dotX, dotY, rawOuterX, rawOuterY])

  if (!enabled) return null

  const showCustom = isVisible && !isHovering
  const outerScale = isHovering ? 0.5 : isMouseDown ? 0.8 : 1

  return (
    <>
      {/* Outer inverted disc with spring follow (hidden on interactive elements so native pointer shows) */}
      <motion.div
        aria-hidden
        data-testid="custom-cursor-outer"
        className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[9999] backdrop-filter backdrop-invert mix-blend-difference"
        style={{
          x: outerX,
          y: outerY,
        }}
        animate={{
          opacity: showCustom ? 1 : 0,
          scale: outerScale,
        }}
        transition={{
          opacity: { duration: 0.12 },
          scale: { type: "spring", stiffness: 450, damping: 28, mass: 0.45 },
        }}
      />

      {/* Inner instant dot (hidden on interactive elements so native pointer shows) */}
      <motion.div
        aria-hidden
        data-testid="custom-cursor-dot"
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999] bg-primary mix-blend-difference"
        style={{
          x: dotX,
          y: dotY,
        }}
        animate={{
          opacity: showCustom ? 1 : 0,
        }}
        transition={{ duration: 0.12 }}
      />
    </>
  )
}
