"use client"

import { useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const WEEKDAY_LABELS = ["Δε", "Τρ", "Τε", "Πέ", "Πα", "Σά", "Κυ"]
const MONTH_BOOKING_WINDOW_DAYS = 30
const MAX_TILT_DEG = 6

function startOfDay(date: Date) {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  return d
}

function toIso(date: Date) {
  const d = startOfDay(date)
  const offset = d.getTimezoneOffset()
  const local = new Date(d.getTime() - offset * 60 * 1000)
  return local.toISOString().slice(0, 10)
}

function startOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1)
}

// Monday-first weekday index (0 = Monday ... 6 = Sunday)
function mondayIndex(date: Date) {
  return (date.getDay() + 6) % 7
}

export interface AvailabilityCalendarProps {
  selectedDate: string | null
  onSelectDate: (iso: string) => void
  bookedSlotsByDate: Record<string, string[]>
  totalSlotsPerDay: number
  isLoading?: boolean
}

export function AvailabilityCalendar({
  selectedDate,
  onSelectDate,
  bookedSlotsByDate,
  totalSlotsPerDay,
  isLoading,
}: AvailabilityCalendarProps) {
  const today = startOfDay(new Date())
  const maxDate = startOfDay(new Date(today.getTime() + (MONTH_BOOKING_WINDOW_DAYS - 1) * 86400000))

  const initialMonth = selectedDate ? startOfMonth(new Date(selectedDate)) : startOfMonth(today)
  const [viewMonth, setViewMonth] = useState(initialMonth)

  const cardRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 })
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 })

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width // 0..1
    const py = (e.clientY - rect.top) / rect.height // 0..1

    const rotateY = (px - 0.5) * 2 * MAX_TILT_DEG
    const rotateX = (0.5 - py) * 2 * MAX_TILT_DEG

    setTilt({ rotateX, rotateY })
    setGlare({ x: px * 100, y: py * 100, opacity: 0.12 })
  }

  function handlePointerLeave() {
    setTilt({ rotateX: 0, rotateY: 0 })
    setGlare((g) => ({ ...g, opacity: 0 }))
  }

  const firstOfMonth = startOfMonth(viewMonth)
  const daysInMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 0).getDate()
  const leadingBlanks = mondayIndex(firstOfMonth)

  const canGoPrev = startOfMonth(viewMonth) > startOfMonth(today)
  const canGoNext = startOfMonth(viewMonth) < startOfMonth(maxDate)

  const cells: Array<{ date: Date; iso: string } | null> = []
  for (let i = 0; i < leadingBlanks; i++) cells.push(null)
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), day)
    cells.push({ date, iso: toIso(date) })
  }

  return (
    <div
      className="[perspective:1200px]"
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
        className="relative overflow-hidden rounded-xl border bg-card p-4 shadow-lg shadow-primary/5 will-change-transform"
      >
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, white, transparent 60%)`,
          }}
        />

        <div className="relative mb-3 flex items-center justify-between">
          <p className="text-sm font-semibold capitalize">
            {viewMonth.toLocaleDateString("el-GR", { month: "long", year: "numeric" })}
          </p>
          <div className="flex gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              disabled={!canGoPrev}
              onClick={() => setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1))}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              disabled={!canGoNext}
              onClick={() => setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1))}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="relative grid grid-cols-7 gap-1 text-center text-xs text-muted-foreground">
          {WEEKDAY_LABELS.map((w) => (
            <div key={w} className="py-1">
              {w}
            </div>
          ))}
        </div>

        <div className="relative mt-1 grid grid-cols-7 gap-1">
          {cells.map((cell, idx) => {
            if (!cell) return <div key={`blank-${idx}`} />

            const { date, iso } = cell
            const isPast = date < today
            const isOutOfWindow = date > maxDate
            const isDisabled = isPast || isOutOfWindow || isLoading
            const bookedCount = bookedSlotsByDate[iso]?.length ?? 0
            const isFull = bookedCount >= totalSlotsPerDay
            const isPartial = bookedCount > 0 && !isFull
            const isSelected = selectedDate === iso
            const isToday = iso === toIso(today)

            return (
              <button
                key={iso}
                type="button"
                disabled={isDisabled || isFull}
                onClick={() => onSelectDate(iso)}
                title={
                  isFull
                    ? "Δεν υπάρχουν διαθέσιμες ώρες"
                    : isPartial
                    ? `${totalSlotsPerDay - bookedCount} διαθέσιμες ώρες`
                    : "Όλες οι ώρες διαθέσιμες"
                }
                className={cn(
                  "relative flex h-10 flex-col items-center justify-center rounded-lg text-sm transition-colors",
                  isDisabled || isFull
                    ? "cursor-not-allowed text-muted-foreground/40"
                    : "cursor-pointer hover:bg-muted",
                  isFull && !isDisabled && "bg-destructive/5 line-through",
                  isSelected && "bg-primary text-primary-foreground shadow-md shadow-primary/30 hover:bg-primary",
                  isToday && !isSelected && "border border-primary/50"
                )}
              >
                {date.getDate()}
                {!isDisabled && !isFull && (
                  <span
                    className={cn(
                      "absolute bottom-1 h-1 w-1 rounded-full",
                      isPartial ? "bg-amber-500" : "bg-emerald-500",
                      isSelected && "bg-primary-foreground"
                    )}
                  />
                )}
              </button>
            )
          })}
        </div>

        <div className="relative mt-4 flex flex-wrap items-center gap-4 border-t pt-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Διαθέσιμο
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" /> Λίγες ώρες
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/40" /> Πλήρες
          </span>
        </div>
      </div>
    </div>
  )
}
