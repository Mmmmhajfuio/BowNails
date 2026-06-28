import FestivityHero from "@/components/ui/festivity-hero"

export function HeroSection() {
  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden bg-background">
      <FestivityHero />
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-primary">
          Nail Studio
        </p>
        <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-7xl">
          Bow Nails
        </h1>
        <p className="mt-4 max-w-md px-4 text-lg text-muted-foreground">
          Φροντίδα & σχέδια νυχιών που κάνουν τη διαφορά
        </p>
        <a
          href="/services"
          className="pointer-events-auto mt-8 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-105"
        >
          Κλείσε ραντεβού
        </a>
      </div>
    </section>
  )
}
