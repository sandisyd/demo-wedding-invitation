"use client"

import { useState, useEffect } from "react"
import { useTheme } from "@/lib/theme-context"
import { SectionLabel, FloralDivider } from "./ornaments"

const WEDDING_DATE = new Date("2026-08-25T08:00:00+07:00")

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function calculateTimeLeft(): TimeLeft {
  const difference = WEDDING_DATE.getTime() - new Date().getTime()

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  }
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  const { theme } = useTheme()

  return (
    <div className="flex flex-col items-center">
      <div
        className={`flex items-center justify-center w-16 h-16 md:w-20 md:h-20 mb-2 ${
          theme === "classic"
            ? "border-2 border-accent/30 bg-card shadow-sm"
            : "bg-card rounded-xl shadow-sm border border-border"
        }`}
      >
        <span
          className={`text-2xl md:text-3xl font-medium text-foreground ${
            theme === "classic" ? "font-serif" : "tabular-nums"
          }`}
        >
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span
        className={`text-xs tracking-[0.15em] uppercase ${
          theme === "classic" ? "text-accent font-serif" : "text-muted-foreground"
        }`}
      >
        {label}
      </span>
    </div>
  )
}

export function CountdownSection() {
  const { theme } = useTheme()
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft())

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative bg-background py-20 md:py-28 overflow-hidden">
      <div className="relative z-10 mx-auto max-w-2xl px-6">
        <div className="flex flex-col items-center text-center mb-10">
          <SectionLabel>Counting Down</SectionLabel>
          <h2
            className={`mt-3 text-3xl md:text-4xl text-foreground ${
              theme === "classic" ? "font-serif italic" : "font-serif"
            }`}
          >
            Save The Date
          </h2>
          <FloralDivider className="mt-4 w-full max-w-xs" />

          <p className={`mt-6 text-sm text-muted-foreground ${
            theme === "classic" ? "font-serif text-base" : ""
          }`}>
            Minggu, 25 Agustus 2026
          </p>
        </div>

        <div className="flex items-center justify-center gap-4 md:gap-6">
          <CountdownUnit value={timeLeft.days} label="Hari" />
          <span className={`text-2xl mb-6 ${
            theme === "classic" ? "text-accent font-serif" : "text-muted-foreground"
          }`}>:</span>
          <CountdownUnit value={timeLeft.hours} label="Jam" />
          <span className={`text-2xl mb-6 ${
            theme === "classic" ? "text-accent font-serif" : "text-muted-foreground"
          }`}>:</span>
          <CountdownUnit value={timeLeft.minutes} label="Menit" />
          <span className={`text-2xl mb-6 ${
            theme === "classic" ? "text-accent font-serif" : "text-muted-foreground"
          }`}>:</span>
          <CountdownUnit value={timeLeft.seconds} label="Detik" />
        </div>

        {/* Add to Calendar */}
        <div className="flex justify-center mt-10">
          <a
            href="#"
            className={`inline-flex items-center gap-2 px-6 py-3 text-xs tracking-[0.15em] uppercase transition-all duration-300 ${
              theme === "classic"
                ? "border border-accent text-accent hover:bg-accent hover:text-accent-foreground font-serif"
                : "bg-primary text-primary-foreground hover:opacity-90 rounded-full"
            }`}
          >
            Tambah ke Kalender
          </a>
        </div>
      </div>
    </section>
  )
}
