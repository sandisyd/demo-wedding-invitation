"use client"

import { useTheme } from "@/lib/theme-context"

export function FloralDivider({ className = "" }: { className?: string }) {
  const { theme } = useTheme()

  if (theme === "modern") {
    return (
      <div className={`flex items-center justify-center gap-4 ${className}`}>
        <div className="h-px flex-1 max-w-24 bg-border" />
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-primary">
          <path
            d="M12 2L14.09 8.26L20.18 8.26L15.18 12.14L17.27 18.4L12 14.92L6.73 18.4L8.82 12.14L3.82 8.26L9.91 8.26L12 2Z"
            fill="currentColor"
            opacity="0.3"
          />
        </svg>
        <div className="h-px flex-1 max-w-24 bg-border" />
      </div>
    )
  }

  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <svg width="80" height="20" viewBox="0 0 80 20" fill="none" className="text-accent">
        <path
          d="M0 10C10 10 10 2 20 2C30 2 30 18 40 18C50 18 50 2 60 2C70 2 70 10 80 10"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
        />
        <circle cx="20" cy="2" r="2" fill="currentColor" opacity="0.5" />
        <circle cx="40" cy="18" r="2" fill="currentColor" opacity="0.5" />
        <circle cx="60" cy="2" r="2" fill="currentColor" opacity="0.5" />
      </svg>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-accent">
        <path d="M8 0L10 6H16L11 9.5L13 16L8 12L3 16L5 9.5L0 6H6L8 0Z" fill="currentColor" />
      </svg>
      <svg width="80" height="20" viewBox="0 0 80 20" fill="none" className="text-accent">
        <path
          d="M0 10C10 10 10 2 20 2C30 2 30 18 40 18C50 18 50 2 60 2C70 2 70 10 80 10"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
        />
        <circle cx="20" cy="2" r="2" fill="currentColor" opacity="0.5" />
        <circle cx="40" cy="18" r="2" fill="currentColor" opacity="0.5" />
        <circle cx="60" cy="2" r="2" fill="currentColor" opacity="0.5" />
      </svg>
    </div>
  )
}

export function SectionLabel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { theme } = useTheme()

  return (
    <span
      className={`inline-block text-xs tracking-[0.3em] uppercase ${
        theme === "classic" ? "font-serif text-accent" : "font-sans text-primary"
      } ${className}`}
    >
      {children}
    </span>
  )
}

export function CornerOrnament({ position }: { position: "top-left" | "top-right" | "bottom-left" | "bottom-right" }) {
  const { theme } = useTheme()
  if (theme !== "classic") return null

  const rotations: Record<string, string> = {
    "top-left": "rotate-0",
    "top-right": "rotate-90",
    "bottom-right": "rotate-180",
    "bottom-left": "-rotate-90",
  }

  const positions: Record<string, string> = {
    "top-left": "top-4 left-4",
    "top-right": "top-4 right-4",
    "bottom-right": "bottom-4 right-4",
    "bottom-left": "bottom-4 left-4",
  }

  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      className={`absolute ${positions[position]} ${rotations[position]} text-accent/30`}
    >
      <path d="M0 0C0 22.09 17.91 40 40 40" stroke="currentColor" strokeWidth="1" />
      <path d="M0 8C0 25.67 14.33 40 32 40" stroke="currentColor" strokeWidth="0.5" />
      <circle cx="2" cy="2" r="2" fill="currentColor" />
    </svg>
  )
}
