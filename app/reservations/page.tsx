import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { ReservationForm } from "@/components/reservation-form"
import { getServiceBySlug } from "@/lib/services"

export const metadata = {
  title: "Ραντεβού — Bow Nails",
  description: "Κλείσε online το ραντεβού σου στο Bow Nails.",
}

export default async function ReservationsPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>
}) {
  const { service } = await searchParams
  const selected = getServiceBySlug(service)

  return (
    <main className="flex flex-1 flex-col py-16">
      <div className="mx-auto w-full max-w-2xl px-4">
        <Link
          href="/services"
          className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" /> Πίσω στις υπηρεσίες
        </Link>

        <div className="mb-10 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.3em] text-primary">
            Reservations
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Κλείσε το ραντεβού σου</h1>
          <p className="mt-2 text-muted-foreground">
            {selected
              ? `Επιλεγμένη υπηρεσία: ${selected.name} (${selected.priceFrom}–${selected.priceTo}€)`
              : "Διάλεξε υπηρεσία, μέρα και ώρα που σου ταιριάζει"}
          </p>
        </div>

        <ReservationForm initialService={selected?.slug} />
      </div>
    </main>
  )
}
