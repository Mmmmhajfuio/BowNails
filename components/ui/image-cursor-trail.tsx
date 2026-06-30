"use client"

import { useRef, type ReactNode } from "react"
import { cn } from "@/lib/utils"

interface ImageMouseTrailProps {
  items: string[]
  children?: ReactNode
  className?: string
  imgClass?: string
  distance?: number
  maxNumberOfImages?: number
  fadeAnimation?: boolean
}

export function ImageCursorTrail({
  items,
  children,
  className,
  maxNumberOfImages = 5,
  imgClass = "w-40 h-48",
  distance = 20,
  fadeAnimation = false,
}: ImageMouseTrailProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const imagesRef = useRef<(HTMLImageElement | null)[]>([])
  const currentZIndexRef = useRef(1)

  const globalIndexRef = useRef(0)
  const lastRef = useRef({ x: 0, y: 0 })

  const activate = (image: HTMLImageElement, x: number, y: number) => {
    const containerRect = containerRef.current?.getBoundingClientRect()
    if (!containerRect) return
    const relativeX = x - containerRect.left
    const relativeY = y - containerRect.top
    image.style.left = `${relativeX}px`
    image.style.top = `${relativeY}px`

    if (currentZIndexRef.current > 40) {
      currentZIndexRef.current = 1
    }
    image.style.zIndex = String(currentZIndexRef.current)
    currentZIndexRef.current++

    image.dataset.status = "active"
    if (fadeAnimation) {
      setTimeout(() => {
        image.dataset.status = "inactive"
      }, 1500)
    }
    lastRef.current = { x, y }
  }

  const distanceFromLast = (x: number, y: number) =>
    Math.hypot(x - lastRef.current.x, y - lastRef.current.y)

  const deactivate = (image: HTMLImageElement) => {
    image.dataset.status = "inactive"
  }

  const handleOnMove = (e: { clientX: number; clientY: number }) => {
    const total = items.length
    if (distanceFromLast(e.clientX, e.clientY) > window.innerWidth / distance) {
      const globalIndex = globalIndexRef.current
      const lead = imagesRef.current[globalIndex % total]
      const tail = imagesRef.current[(((globalIndex - maxNumberOfImages) % total) + total) % total]
      if (lead) activate(lead, e.clientX, e.clientY)
      if (tail && globalIndex >= maxNumberOfImages) deactivate(tail)
      globalIndexRef.current++
    }
  }

  return (
    <section
      onMouseMove={(e) => handleOnMove(e.nativeEvent)}
      onTouchMove={(e) => handleOnMove(e.touches[0])}
      ref={containerRef}
      className={cn(
        "relative grid h-[600px] w-full place-content-center overflow-hidden rounded-lg",
        className
      )}
    >
      {items.map((item, index) => (
        <img
          key={index}
          className={cn(
            "absolute -translate-x-1/2 -translate-y-1/2 scale-0 rounded-3xl object-cover opacity-0 transition-transform duration-300 data-[status='active']:scale-100 data-[status='active']:opacity-100 data-[status='active']:duration-500 data-[status='active']:ease-out",
            imgClass
          )}
          data-index={index}
          data-status="inactive"
          src={item}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          ref={(el) => {
            imagesRef.current[index] = el
          }}
        />
      ))}
      {children}

      {/* Η παραπάνω galleria ενεργοποιείται μόνο με κίνηση ποντικιού/αφή, οπότε δεν
          είναι προσβάσιμη σε screen readers. Αυτή η λίστα κρατάει το περιεχόμενο
          διαθέσιμο χωρίς να επηρεάζει την εμφάνιση. */}
      <ul className="sr-only">
        {items.map((item, index) => (
          <li key={item}>
            <img src={item} alt={`Φωτογραφία δουλειάς Bow Nails #${index + 1}`} />
          </li>
        ))}
      </ul>
    </section>
  )
}
