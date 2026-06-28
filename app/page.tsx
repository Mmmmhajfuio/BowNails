import { HeroSection } from "@/components/hero-section"
import { GallerySection } from "@/components/gallery-section"
import { ServicesSection } from "@/components/services-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { Footerdemo } from "@/components/ui/footer-section"

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <HeroSection />
      <GallerySection />
      <ServicesSection />
      <TestimonialsSection />
      <Footerdemo />
    </main>
  )
}
