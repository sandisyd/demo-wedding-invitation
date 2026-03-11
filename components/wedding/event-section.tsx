"use client"

import { useTheme } from "@/lib/theme-context"
import { SectionLabel, FloralDivider, CornerOrnament } from "./ornaments"
import { MapPin, Clock, Calendar } from "lucide-react"

interface EventCardProps {
  title: string
  date: string
  time: string
  location: string
  address: string
  mapUrl: string
}

function EventCard({ title, date, time, location, address, mapUrl }: EventCardProps) {
  const { theme } = useTheme()

  return (
    <div
      className={`relative flex flex-col items-center text-center p-8 ${
        theme === "classic"
          ? "bg-card border border-accent/20 shadow-md"
          : "bg-card rounded-2xl shadow-sm border border-border"
      }`}
    >
      {theme === "classic" && (
        <>
          <CornerOrnament position="top-left" />
          <CornerOrnament position="top-right" />
          <CornerOrnament position="bottom-left" />
          <CornerOrnament position="bottom-right" />
        </>
      )}

      <h3
        className={`text-xl md:text-2xl text-foreground mb-6 ${
          theme === "classic" ? "font-serif italic" : "font-serif"
        }`}
      >
        {title}
      </h3>

      <div className="flex flex-col gap-4 mb-6">
        <div className="flex items-center gap-3 text-muted-foreground">
          <Calendar className="w-4 h-4 text-primary shrink-0" />
          <span className={`text-sm ${theme === "classic" ? "font-serif" : ""}`}>{date}</span>
        </div>
        <div className="flex items-center gap-3 text-muted-foreground">
          <Clock className="w-4 h-4 text-primary shrink-0" />
          <span className={`text-sm ${theme === "classic" ? "font-serif" : ""}`}>{time}</span>
        </div>
        <div className="flex items-start gap-3 text-muted-foreground">
          <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <div className="text-left">
            <p className={`text-sm font-medium text-foreground ${theme === "classic" ? "font-serif" : ""}`}>
              {location}
            </p>
            <p className={`text-xs mt-1 ${theme === "classic" ? "font-serif" : ""}`}>{address}</p>
          </div>
        </div>
      </div>

      <a
        href={mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-2 px-6 py-2.5 text-xs tracking-[0.15em] uppercase transition-all duration-300 ${
          theme === "classic"
            ? "border border-accent text-accent hover:bg-accent hover:text-accent-foreground font-serif"
            : "bg-primary text-primary-foreground hover:opacity-90 rounded-full"
        }`}
      >
        <MapPin className="w-3.5 h-3.5" />
        Lihat Lokasi
      </a>
    </div>
  )
}

export function EventSection() {
  const { theme } = useTheme()

  return (
    <section className="relative bg-background py-20 md:py-28 overflow-hidden">
      <div className="relative z-10 mx-auto max-w-4xl px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <SectionLabel>Jadwal Acara</SectionLabel>
          <h2
            className={`mt-3 text-3xl md:text-4xl text-foreground ${
              theme === "classic" ? "font-serif italic" : "font-serif"
            }`}
          >
            Informasi Acara
          </h2>
          <FloralDivider className="mt-4 w-full max-w-xs" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <EventCard
            title="Akad Nikah"
            date="Minggu, 25 Agustus 2026"
            time="08:00 - 10:00 WIB"
            location="Masjid Al-Ikhlas"
            address="Jl. Raya Kebayoran No. 123, Jakarta Selatan"
            mapUrl="https://maps.google.com"
          />
          <EventCard
            title="Resepsi"
            date="Minggu, 25 Agustus 2026"
            time="11:00 - 14:00 WIB"
            location="Grand Ballroom Hotel Mulia"
            address="Jl. Asia Afrika No. 456, Jakarta Selatan"
            mapUrl="https://maps.google.com"
          />
        </div>
      </div>
    </section>
  )
}
