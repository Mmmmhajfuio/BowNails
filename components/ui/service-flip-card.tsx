"use client"

import { useState } from "react"
import Link from "next/link"
import type { LucideIcon } from "lucide-react"
import { Service3DIcon } from "@/components/ui/service-3d-icon"

export interface ServiceFlipCardProps {
  slug: string
  name: string
  icon: LucideIcon
  priceFrom: number
  duration: string
  shortDescription: string
}

// Each service gets its own little 3D card: it flips 180° on hover (desktop)
// or tap (mobile/touch) to reveal the description and a booking CTA on the back.
export function ServiceFlipCard({
  slug,
  name,
  icon,
  priceFrom,
  duration,
  shortDescription,
}: ServiceFlipCardProps) {
  const [flipped, setFlipped] = useState(false)

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      onClick={() => setFlipped((f) => !f)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          setFlipped((f) => !f)
        }
      }}
      className="group flip-card h-48 cursor-pointer [perspective:1200px]"
    >
      <div
        className="flip-card-inner relative h-full w-full"
        style={flipped ? { transform: "rotateY(180deg)" } : undefined}
      >
        <div className="flip-card-face absolute inset-0 flex flex-col rounded-2xl border bg-card p-5 shadow-sm transition-shadow group-hover:shadow-md">
          <Service3DIcon icon={icon} className="mb-3" />
          <h3 className="font-semibold">{name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            από {priceFrom}€ · {duration}
          </p>
          <span className="mt-auto text-xs text-muted-foreground/70">Πάτησε για λεπτομέρειες</span>
        </div>

        <div className="flip-card-face flip-card-face-back absolute inset-0 flex flex-col rounded-2xl border bg-primary/5 p-5 shadow-sm">
          <p className="text-sm text-muted-foreground">{shortDescription}</p>
          <Link
            href={`/reservations?service=${slug}`}
            onClick={(e) => e.stopPropagation()}
            className="mt-auto inline-flex items-center justify-center rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
          >
            Κλείσε ραντεβού
          </Link>
        </div>
      </div>
    </div>
  )
}
