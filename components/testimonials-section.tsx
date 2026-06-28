"use client"

import { Heart, Sparkles, Star, Clock, ThumbsUp } from "lucide-react"
import { TestimonialStack, type Testimonial } from "@/components/ui/glass-testimonial-swiper"

const testimonialsData: Testimonial[] = [
  {
    id: 1,
    initials: "ΕΚ",
    name: "Ελένη Κ.",
    role: "Πελάτισσα 2 χρόνια",
    quote:
      "Τα νύχια μου κρατάνε άψογα για εβδομάδες και τα σχέδια είναι πάντα μοναδικά. Δεν πάω πουθενά αλλού πια!",
    tags: [{ text: "FEATURED", type: "featured" }, { text: "Gel", type: "default" }],
    stats: [{ icon: Heart, text: "Σταθερή πελάτισσα" }, { icon: Clock, text: "2 χρόνια" }],
    avatarGradient: "linear-gradient(135deg, #f472b6, #db2777)",
  },
  {
    id: 2,
    initials: "ΜΠ",
    name: "Μαρία Π.",
    role: "Νέα πελάτισσα",
    quote:
      "Πολύ φιλικό προσωπικό, καθαρός χώρος και τέλεια αισθητική. Έκλεισα κατευθείαν το επόμενο ραντεβού μου.",
    tags: [{ text: "Manicure", type: "default" }],
    stats: [{ icon: ThumbsUp, text: "Το συστήνει" }, { icon: Star, text: "5/5" }],
    avatarGradient: "linear-gradient(135deg, #fb7185, #e11d48)",
  },
  {
    id: 3,
    initials: "ΣΔ",
    name: "Σοφία Δ.",
    role: "Πελάτισσα 1 χρόνο",
    quote:
      "Τα nail art σχέδια είναι έργα τέχνης. Πάντα προσέχουν τη λεπτομέρεια και προτείνουν ό,τι μου ταιριάζει.",
    tags: [{ text: "Nail Art", type: "featured" }],
    stats: [{ icon: Sparkles, text: "Μοναδικά σχέδια" }],
    avatarGradient: "linear-gradient(135deg, #f9a8d4, #be185d)",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-muted/30 py-20">
      <div className="mx-auto w-full max-w-2xl px-4">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.3em] text-primary">
            Testimonials
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Τι λένε οι πελάτισσές μας</h2>
        </div>
        <TestimonialStack testimonials={testimonialsData} />
      </div>
    </section>
  )
}
