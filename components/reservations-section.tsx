"use client"

import { useState } from "react"
import { NumberedPagination } from "@/components/ui/numbered-pagination"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const TOTAL_DAYS = 14

const timeSlots = ["09:00", "10:30", "12:00", "14:00", "16:00", "18:00"]

function getDayLabel(page: number) {
  const date = new Date()
  date.setDate(date.getDate() + (page - 1))
  return date.toLocaleDateString("el-GR", { weekday: "short", day: "numeric", month: "numeric" })
}

export function ReservationsSection() {
  const [currentDay, setCurrentDay] = useState(1)
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)

  return (
    <section id="reservations" className="py-20">
      <div className="mx-auto w-full max-w-2xl px-4">
        <div className="mb-10 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.3em] text-primary">
            Reservations
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Κλείσε το ραντεβού σου</h2>
          <p className="mt-2 text-muted-foreground">Διάλεξε μέρα και ώρα που σου ταιριάζει</p>
        </div>

        <div className="rounded-2xl border bg-card p-6 shadow-sm">
          <p className="mb-3 text-sm font-medium text-muted-foreground">{getDayLabel(currentDay)}</p>
          <div className="mb-6 grid grid-cols-3 gap-2">
            {timeSlots.map((slot) => (
              <Button
                key={slot}
                type="button"
                variant={selectedSlot === slot ? "default" : "outline"}
                onClick={() => setSelectedSlot(slot)}
              >
                {slot}
              </Button>
            ))}
          </div>

          <NumberedPagination
            currentPage={currentDay}
            totalPages={TOTAL_DAYS}
            paginationItemsToDisplay={5}
            onPageChange={(page) => {
              setCurrentDay(page)
              setSelectedSlot(null)
            }}
          />

          <form
            className="mt-8 space-y-4 border-t pt-6"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="space-y-2">
              <Label htmlFor="name">Όνομα</Label>
              <Input id="name" placeholder="Το όνομά σου" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Τηλέφωνο</Label>
              <Input id="phone" type="tel" placeholder="69xxxxxxxx" required />
            </div>
            <Button type="submit" className="w-full" disabled={!selectedSlot}>
              {selectedSlot
                ? `Κράτηση για ${getDayLabel(currentDay)} στις ${selectedSlot}`
                : "Επίλεξε ώρα για να συνεχίσεις"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
