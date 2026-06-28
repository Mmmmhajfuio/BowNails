import { NextRequest, NextResponse } from "next/server"
import { promises as fs } from "fs"
import path from "path"
import { sendReservationNotificationEmail } from "@/lib/email"

const DATA_DIR = path.join(process.cwd(), "data")
const DATA_FILE = path.join(DATA_DIR, "reservations.json")

interface Reservation {
  id: string
  service: string
  date: string
  time: string
  name: string
  phone: string
  notes: string
  createdAt: string
}

async function readReservations(): Promise<Reservation[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8")
    return JSON.parse(raw) as Reservation[]
  } catch {
    return []
  }
}

async function writeReservations(reservations: Reservation[]) {
  await fs.mkdir(DATA_DIR, { recursive: true })
  await fs.writeFile(DATA_FILE, JSON.stringify(reservations, null, 2), "utf-8")
}

export async function GET() {
  const reservations = await readReservations()
  return NextResponse.json({ reservations })
}

export async function POST(request: NextRequest) {
  let body: Partial<Reservation>

  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Μη έγκυρα δεδομένα." }, { status: 400 })
  }

  const { service, date, time, name, phone, notes } = body

  if (!service || !date || !time || !name || !phone) {
    return NextResponse.json(
      { error: "Συμπλήρωσε υπηρεσία, ημέρα, ώρα, όνομα και τηλέφωνο." },
      { status: 400 }
    )
  }

  const reservations = await readReservations()

  // One technician/chair in this demo: a date+time slot can only be booked once,
  // regardless of which service it's for.
  const isAlreadyBooked = reservations.some((r) => r.date === date && r.time === time)
  if (isAlreadyBooked) {
    return NextResponse.json(
      { error: "Αυτή η ώρα μόλις κλείστηκε από κάποιον άλλον. Διάλεξε άλλη ώρα." },
      { status: 409 }
    )
  }

  const reservation: Reservation = {
    id: `BN-${Date.now().toString(36).toUpperCase()}`,
    service: String(service),
    date: String(date),
    time: String(time),
    name: String(name),
    phone: String(phone),
    notes: notes ? String(notes) : "",
    createdAt: new Date().toISOString(),
  }

  reservations.push(reservation)
  await writeReservations(reservations)

  // Best-effort: never let an email hiccup break the booking itself.
  sendReservationNotificationEmail(reservation).catch((err) => {
    console.error("[reservations] Αναπάντητο σφάλμα στην αποστολή email:", err)
  })

  return NextResponse.json({ reservation }, { status: 201 })
}
