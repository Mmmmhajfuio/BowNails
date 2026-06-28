"use client"

import { ImageCursorTrail } from "@/components/ui/image-cursor-trail"

// Βάλε τις φωτογραφίες σου στο public/gallery/ και πρόσθεσε τα filenames εδώ.
const galleryImages = [
  "/gallery/nail-1.jpg",
  "/gallery/nail-2.jpg",
  "/gallery/nail-3.jpg",
  "/gallery/nail-4.jpg",
  "/gallery/nail-5.jpg",
  "/gallery/nail-6.jpg",
  "/gallery/nail-7.jpg",
  "/gallery/nail-8.jpg",
  "/gallery/nail-9.jpg",
  "/gallery/nail-10.jpg",
  "/gallery/nail-11.jpg",
  "/gallery/nail-12.jpg",
  "/gallery/nail-13.jpg",
  "/gallery/nail-14.jpg",
]

export function GallerySection() {
  return (
    <section id="gallery" className="bg-muted/30 py-20">
      <div className="mx-auto w-full max-w-4xl px-4">
        <div className="mb-10 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.3em] text-primary">
            Gallery
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Κούνησε το ποντίκι για να δεις τη δουλειά μας
          </h2>
        </div>
        <div className="rounded-3xl border border-border p-2 shadow-sm">
          <div className="relative w-full rounded-2xl border border-border bg-muted shadow-sm">
            <ImageCursorTrail
              items={galleryImages}
              maxNumberOfImages={5}
              distance={25}
              imgClass="sm:w-40 w-28 sm:h-48 h-36"
              className="rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
