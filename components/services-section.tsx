import Link from "next/link"
import { SERVICES } from "@/lib/services"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function ServicesSection() {
  return (
    <section id="services" className="py-20">
      <div className="mx-auto w-full max-w-4xl px-4">
        <div className="mb-10 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.3em] text-primary">
            Services
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Οι υπηρεσίες μας</h2>
          <p className="mt-2 text-muted-foreground">
            Διάλεξε αυτό που σου ταιριάζει και κλείσε ραντεβού online
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = service.icon
            return (
              <Link
                key={service.slug}
                href={`/reservations?service=${service.slug}`}
                className="group rounded-2xl border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold">{service.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  από {service.priceFrom}€ · {service.duration}
                </p>
              </Link>
            )
          })}
        </div>

        <div className="mt-10 text-center">
          <Link href="/services" className={cn(buttonVariants({ variant: "default" }), "px-6")}>
            Δες όλες τις υπηρεσίες &amp; τιμές
          </Link>
        </div>
      </div>
    </section>
  )
}
