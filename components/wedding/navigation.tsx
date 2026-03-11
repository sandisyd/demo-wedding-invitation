"use client"

import { useState } from "react"
import { useTheme } from "@/lib/theme-context"
import {
  Home,
  Heart,
  Calendar,
  Clock,
  Image as ImageIcon,
  Send,
  Gift,
  Menu,
  X,
} from "lucide-react"

const navItems = [
  { id: "opening", label: "Pembuka", icon: Home },
  { id: "couple", label: "Mempelai", icon: Heart },
  { id: "event", label: "Acara", icon: Calendar },
  { id: "story", label: "Love Story", icon: Clock },
  { id: "countdown", label: "Hitung Mundur", icon: Clock },
  { id: "gallery", label: "Galeri", icon: ImageIcon },
  { id: "rsvp", label: "RSVP", icon: Send },
  { id: "gift", label: "Hadiah", icon: Gift },
]

export function Navigation() {
  const { theme } = useTheme()
  const [isOpen, setIsOpen] = useState(false)

  const scrollTo = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsOpen(false)
    }
  }

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 w-12 h-12 flex items-center justify-center shadow-lg transition-all duration-300 ${
          theme === "classic"
            ? "bg-primary text-primary-foreground border border-accent/30"
            : "bg-primary text-primary-foreground rounded-full"
        }`}
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Navigation Panel */}
      <nav
        className={`fixed bottom-20 right-6 z-50 transition-all duration-300 ${
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        role="navigation"
        aria-label="Wedding invitation sections"
      >
        <div className={`flex flex-col gap-1 p-2 shadow-xl backdrop-blur-md ${
          theme === "classic"
            ? "bg-card/95 border border-accent/20"
            : "bg-card/95 rounded-xl border border-border"
        }`}>
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`flex items-center gap-3 px-4 py-2.5 text-left text-sm transition-all duration-200 ${
                  theme === "classic"
                    ? "font-serif text-foreground hover:bg-accent/10 hover:text-accent"
                    : "text-foreground hover:bg-primary/5 hover:text-primary rounded-lg"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            )
          })}
        </div>
      </nav>
    </>
  )
}
