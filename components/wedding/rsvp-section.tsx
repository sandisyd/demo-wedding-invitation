"use client"

import { useState } from "react"
import { useTheme } from "@/lib/theme-context"
import { SectionLabel, FloralDivider } from "./ornaments"
import { Check, Users, MessageSquare } from "lucide-react"

export function RsvpSection() {
  const { theme } = useTheme()
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    attendance: "",
    guests: "1",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const inputStyles = theme === "classic"
    ? "bg-card border-2 border-accent/20 text-foreground placeholder:text-muted-foreground/50 focus:border-accent focus:outline-none font-serif px-4 py-3"
    : "bg-card border border-border text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none rounded-lg px-4 py-3"

  const labelStyles = `block text-sm mb-2 ${
    theme === "classic" ? "font-serif text-foreground" : "text-muted-foreground font-medium"
  }`

  return (
    <section className="relative bg-background py-20 md:py-28 overflow-hidden">
      <div className="relative z-10 mx-auto max-w-xl px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <SectionLabel>Konfirmasi Kehadiran</SectionLabel>
          <h2
            className={`mt-3 text-3xl md:text-4xl text-foreground ${
              theme === "classic" ? "font-serif italic" : "font-serif"
            }`}
          >
            Reservasi
          </h2>
          <FloralDivider className="mt-4 w-full max-w-xs" />
          <p className={`mt-4 text-sm text-muted-foreground max-w-md ${
            theme === "classic" ? "font-serif" : ""
          }`}>
            Merupakan suatu kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir
            untuk memberikan doa restu kepada kedua mempelai.
          </p>
        </div>

        {submitted ? (
          <div className={`flex flex-col items-center text-center p-10 ${
            theme === "classic" ? "bg-card border border-accent/20" : "bg-card rounded-2xl border border-border"
          }`}>
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
              theme === "classic" ? "bg-accent/10 border-2 border-accent" : "bg-primary/10"
            }`}>
              <Check className={`w-8 h-8 ${theme === "classic" ? "text-accent" : "text-primary"}`} />
            </div>
            <h3 className={`text-xl text-foreground mb-2 ${
              theme === "classic" ? "font-serif italic" : "font-serif"
            }`}>
              Terima Kasih!
            </h3>
            <p className={`text-sm text-muted-foreground ${theme === "classic" ? "font-serif" : ""}`}>
              Konfirmasi kehadiran Anda telah kami terima. Sampai jumpa di hari bahagia kami!
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label className={labelStyles} htmlFor="rsvp-name">
                Nama Lengkap
              </label>
              <input
                id="rsvp-name"
                type="text"
                placeholder="Masukkan nama lengkap"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={`w-full ${inputStyles}`}
                required
              />
            </div>

            <div>
              <label className={labelStyles}>Konfirmasi Kehadiran</label>
              <div className="flex gap-3">
                {[
                  { value: "hadir", label: "Hadir" },
                  { value: "tidak", label: "Tidak Hadir" },
                  { value: "ragu", label: "Masih Ragu" },
                ].map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setFormData({ ...formData, attendance: option.value })}
                    className={`flex-1 py-3 text-sm transition-all duration-300 ${
                      theme === "classic"
                        ? `border-2 font-serif ${
                            formData.attendance === option.value
                              ? "border-accent bg-accent text-accent-foreground"
                              : "border-accent/20 text-muted-foreground hover:border-accent/40"
                          }`
                        : `rounded-lg border ${
                            formData.attendance === option.value
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border text-muted-foreground hover:border-primary/40"
                          }`
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className={labelStyles} htmlFor="rsvp-guests">
                <Users className="w-4 h-4 inline mr-2" />
                Jumlah Tamu
              </label>
              <select
                id="rsvp-guests"
                value={formData.guests}
                onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                className={`w-full ${inputStyles}`}
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={String(n)}>
                    {n} Orang
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelStyles} htmlFor="rsvp-message">
                <MessageSquare className="w-4 h-4 inline mr-2" />
                Ucapan & Doa
              </label>
              <textarea
                id="rsvp-message"
                placeholder="Tuliskan ucapan dan doa untuk kedua mempelai..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={4}
                className={`w-full resize-none ${inputStyles}`}
              />
            </div>

            <button
              type="submit"
              className={`w-full py-3.5 text-sm tracking-[0.15em] uppercase transition-all duration-300 mt-2 ${
                theme === "classic"
                  ? "bg-primary text-primary-foreground hover:opacity-90 font-serif"
                  : "bg-primary text-primary-foreground hover:opacity-90 rounded-full"
              }`}
            >
              Kirim Konfirmasi
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
