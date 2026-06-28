"use client"

import { useRef, useState, type ReactNode } from "react"
import { cn } from "@/lib/utils"

const DEFAULT_MAX_TILT_DEG = 10

export interface Tilt3DProps {
  children: ReactNode
  className?: string
  maxTilt?: number
}

// Reusable pointer-driven 3D tilt wrapper (same technique used in the
// availability calendar) — tilts its content toward the cursor and adds a
// soft glare highlight, so any card can get a 3D feel on hover.
export function Tilt3D({ children, className, maxTilt = DEFAULT_MAX_TILT_DEG }: Tilt3DProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 })
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 })

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height

    const rotateY = (px - 0.5) * 2 * maxTilt
    const rotateX = (0.5 - py) * 2 * maxTilt

    setTilt({ rotateX, rotateY })
    setGlare({ x: px * 100, y: py * 100, opacity: 0.12 })
  }

  function handlePointerLeave() {
    setTilt({ rotateX: 0, rotateY: 0 })
    setGlare((g) => ({ ...g, opacity: 0 }))
  }

  return (
    <div
      className="h-full [perspective:1200px]"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div
        ref={cardRef}
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transition: "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)",
          transformStyle: "preserve-3d",
        }}
        className={cn("relative h-full will-change-transform", className)}
      >
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, white, transparent 60%)`,
          }}
        />
        {children}
      </div>
    </div>
  )
}
