"use client"

import { useState } from "react"
import { useTheme } from "@/lib/theme-context"
import { SectionLabel, FloralDivider } from "./ornaments"
import Image from "next/image"
import { X } from "lucide-react"

const galleryImages = [
  { src: "/images/gallery-1.jpg", alt: "Prewedding photo 1", span: "col-span-2 row-span-2" },
  { src: "/images/gallery-2.jpg", alt: "Prewedding photo 2", span: "col-span-1 row-span-1" },
  { src: "/images/gallery-3.jpg", alt: "Prewedding photo 3", span: "col-span-1 row-span-1" },
  { src: "/images/gallery-4.jpg", alt: "Prewedding photo 4", span: "col-span-1 row-span-1" },
  { src: "/images/gallery-5.jpg", alt: "Prewedding photo 5", span: "col-span-1 row-span-1" },
  { src: "/images/gallery-6.jpg", alt: "Prewedding photo 6", span: "col-span-2 row-span-1" },
]

export function GallerySection() {
  const { theme } = useTheme()
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  return (
    <section className="relative bg-secondary py-20 md:py-28 overflow-hidden">
      <div className="relative z-10 mx-auto max-w-5xl px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <SectionLabel>Our Moments</SectionLabel>
          <h2
            className={`mt-3 text-3xl md:text-4xl text-foreground ${
              theme === "classic" ? "font-serif italic" : "font-serif"
            }`}
          >
            Album Foto
          </h2>
          <FloralDivider className="mt-4 w-full max-w-xs" />
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {galleryImages.map((img, index) => (
            <button
              key={img.src}
              onClick={() => setLightboxIndex(index)}
              className={`group relative overflow-hidden aspect-square ${
                index === 0 ? "col-span-2 row-span-2" : ""
              } ${index === 5 ? "col-span-2" : ""} ${
                theme === "classic" ? "border border-accent/10" : "rounded-lg"
              }`}
              aria-label={`View ${img.alt}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-label="Photo viewer"
        >
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors z-10"
            aria-label="Close lightbox"
          >
            <X className="w-8 h-8" />
          </button>

          <div className="relative w-full max-w-3xl aspect-[4/3]">
            <Image
              src={galleryImages[lightboxIndex].src}
              alt={galleryImages[lightboxIndex].alt}
              fill
              className="object-contain"
            />
          </div>

          {/* Navigation */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2">
            {galleryImages.map((_, index) => (
              <button
                key={index}
                onClick={(e) => {
                  e.stopPropagation()
                  setLightboxIndex(index)
                }}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === lightboxIndex ? "bg-white w-6" : "bg-white/40 hover:bg-white/60"
                }`}
                aria-label={`View photo ${index + 1}`}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
