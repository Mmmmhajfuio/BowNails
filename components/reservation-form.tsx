"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { CheckCircle2, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AvailabilityCalendar } from "@/components/ui/availability-calendar"
import { SERVICES } from "@/lib/services"

const TIME_SLOTS = ["09:00", "10:30", "12:00", "14:00", "16:00", "18:00"]

interface ExistingReservation {
  id: string
  service: string
  date: string
  time: string
}

type Status = "idle" | "submitting" | "success" | "error"

function formatDateLabel(iso: string) {
  // Parse as local date to avoid UTC off-by-one shifts.
  const [y, m, d] = iso.split("-").map(Number)
  const date = new Date(y, m - 1, d)
  return date.toLocaleDateString("el-GR", { weekday: "short", day: "numeric", month: "long" })
}

export function ReservationForm({ initialService }: { initialService?: string }) {
  const defaultSlug = SERVICES.some((s) => s.slug === initialService)
    ? (initialService as string)
    : SERVICES[0].slug

  const [serviceSlug, setServiceSlug] = useState(defaultSlug)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [notes, setNotes] = useState("")
  const [status, setStatus] = useState<Status>("idle")
  const [error, setError] = useState<string | null>(null)
  const [reservationId, setReservationId] = useState<string | null>(null)

  const [reservations, setReservations] = useState<ExistingReservation[]>([])
  const [loadingAvailability, setLoadingAvailability] = useState(true)

  const selectedService = SERVICES.find((s) => s.slug === serviceSlug) ?? SERVICES[0]

  async function loadAvailability() {
    try {
      const res = await fetch("/api/reservations", { cache: "no-store" })
      const data = await res.json()
      setReservations(data.reservations ?? [])
    } catch {
      // If availability can't be loaded, fall back to letting the calendar show everything open.
    } finally {
      setLoadingAvailability(false)
    }
  }

  useEffect(() => {
    loadAvailability()
  }, [])

  // One technician/chair in this demo, so a booked slot blocks that time regardless of service.
  const bookedSlotsByDate = useMemo(() => {
    const map: Record<string, string[]> = {}
    for (const r of reservations) {
      if (!map[r.date]) map[r.date] = []
      map[r.date].push(r.time)
    }
    return map
  }, [reservations])

  const bookedTimesForSelectedDate = selectedDate ? bookedSlotsByDate[selectedDate] ?? [] : []

  function handleSelectDate(iso: string) {
    setSelectedDate(iso)
    setSelectedSlot(null)
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!selectedSlot || !selectedDate) return

    setStatus("submitting")
    setError(null)

    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service: selectedService.name,
          date: selectedDate,
          time: selectedSlot,
          name,
          phone,
          notes,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        if (res.status === 409) {
          // Someone else grabbed this slot first — refresh availability so the calendar reflects reality.
          await loadAvailability()
          setSelectedSlot(null)
        }
        throw new Error(data?.error ?? "Κάτι πήγε στραβά. Δοκίμασε ξανά.")
      }

      setReservationId(data.reservation.id)
      setStatus("success")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Κάτι πήγε στραβά. Δοκίμασε ξανά.")
      setStatus("error")
    }
  }

  if (status === "success" && selectedDate) {
    return (
      <div className="rounded-2xl border bg-card p-8 text-center shadow-sm">
        <CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-primary" />
        <h3 className="text-xl font-semibold">Το ραντεβού σου επιβεβαιώθηκε!</h3>
        <p className="mt-2 text-muted-foreground">
          {selectedService.name} · {formatDateLabel(selectedDate)} στις {selectedSlot}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Κωδικός κράτησης: <span className="font-mono text-foreground">{reservationId}</span>
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          Θα λάβεις επιβεβαίωση στο τηλέφωνο που δήλωσες. Σε περιμένουμε!
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow transition-transform hover:scale-105"
        >
          Επιστροφή στην αρχική
        </Link>
      </div>
    )
  }

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm">
      <div className="mb-6">
        <Label className="mb-2 block">Υπηρεσία</Label>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {SERVICES.map((s) => (
            <button
              key={s.slug}
              type="button"
              onClick={() => setServiceSlug(s.slug)}
              className={`rounded-lg border px-3 py-2 text-left text-sm transition-colors ${
                serviceSlug === s.slug
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border hover:bg-muted"
              }`}
            >
              <span className="block font-medium">{s.name}</span>
              <span className="block text-xs text-muted-foreground">από {s.priceFrom}€</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <Label className="mb-2 block">Ημερομηνία</Label>
        <AvailabilityCalendar
          selectedDate={selectedDate}
          onSelectDate={handleSelectDate}
          bookedSlotsByDate={bookedSlotsByDate}
          totalSlotsPerDay={TIME_SLOTS.length}
          isLoading={loadingAvailability}
        />
      </div>

      {selectedDate && (
        <div className="mb-4">
          <p className="mb-3 text-sm font-medium text-muted-foreground">
            Διαθέσιμες ώρες — {formatDateLabel(selectedDate)}
          </p>
          <div className="grid grid-cols-3 gap-2">
            {TIME_SLOTS.map((slot) => {
              const isTaken = bookedTimesForSelectedDate.includes(slot)
              return (
                <Button
                  key={slot}
                  type="button"
                  variant={selectedSlot === slot ? "default" : "outline"}
                  disabled={isTaken}
                  onClick={() => setSelectedSlot(slot)}
                >
                  {isTaken ? "Κλεισμένο" : slot}
                </Button>
              )
            })}
          </div>
        </div>
      )}

      <form className="mt-8 space-y-4 border-t pt-6" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <Label htmlFor="name">Όνομα</Label>
          <Input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Το όνομά σου"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Τηλέφωνο</Label>
          <Input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="69xxxxxxxx"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="notes">Σημειώσεις (προαιρετικό)</Label>
          <Input
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="π.χ. προτίμηση σχεδίου ή τεχνίτριας"
          />
        </div>

        {error && <p className="text-sm text-destructive">{error}</p>}

        <Button
          type="submit"
          className="w-full"
          disabled={!selectedSlot || !selectedDate || status === "submitting"}
        >
          {status === "submitting" ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" /> Καταχώρηση...
            </span>
          ) : selectedSlot && selectedDate ? (
            `Κράτηση: ${selectedService.name} · ${formatDateLabel(selectedDate)} στις ${selectedSlot}`
          ) : (
            "Επίλεξε ημερομηνία και ώρα για να συνεχίσεις"
          )}
        </Button>
      </form>
    </div>
  )
}
