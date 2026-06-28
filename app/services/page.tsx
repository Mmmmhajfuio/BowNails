import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { SERVICES } from "@/lib/services"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const metadata = {
  title: "Υπηρεσίες & Τιμές — Bow Nails",
  description: "Δες όλες τις υπηρεσίες μας και τις ενδεικτικές τιμές, και κλείσε ραντεβού online.",
}

export default function ServicesPage() {
  return (
    <main className="flex flex-1 flex-col py-16">
      <div className="mx-auto w-full max-w-5xl px-4">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" /> Αρχική
        </Link>

        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.3em] text-primary">Services</p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Υπηρεσίες &amp; Τιμές</h1>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Διάλεξε την υπηρεσία που σε ενδιαφέρει και κλείσε το ραντεβού σου σε λίγα δευτερόλεπτα.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = service.icon
            return (
              <div
                key={service.slug}
                className="flex flex-col rounded-2xl border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-semibold">{service.name}</h2>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{service.shortDescription}</p>
                <div className="mt-4 flex items-baseline justify-between border-t pt-4">
                  <span className="text-sm text-muted-foreground">{service.duration}</span>
                  <span className="text-lg font-semibold text-primary">
                    {service.priceFrom}–{service.priceTo}€
                  </span>
                </div>
                {service.priceNote && (
                  <p className="mt-1 text-xs text-muted-foreground">{service.priceNote}</p>
                )}
                <Link
                  href={`/reservations?service=${service.slug}`}
                  className={cn(buttonVariants({ variant: "default" }), "mt-5 w-full")}
                >
                  Κλείσε ραντεβού
                </Link>
              </div>
            )
          })}
        </div>

        <p className="mt-10 text-center text-xs text-muted-foreground">
          Οι τιμές είναι ενδεικτικές, βάσει έρευνας αγοράς σε beauty studios της Αττικής (2026), και
          ενδέχεται να διαφοροποιηθούν κατά την επιβεβαίωση του ραντεβού.
        </p>
      </div>
    </main>
  )
}
