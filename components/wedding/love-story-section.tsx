"use client"

import { useTheme } from "@/lib/theme-context"
import { SectionLabel, FloralDivider } from "./ornaments"
import { Heart } from "lucide-react"

const loveStoryData = [
  {
    year: "2019",
    title: "Pertama Bertemu",
    description:
      "Kami pertama kali bertemu di acara reuni kampus. Saat itu, ada sesuatu yang berbeda ketika mata kami saling bertemu.",
  },
  {
    year: "2020",
    title: "Mulai Dekat",
    description:
      "Setelah sering berkomunikasi, kami mulai menyadari bahwa ada perasaan yang lebih dari sekedar pertemanan biasa.",
  },
  {
    year: "2021",
    title: "Resmi Berpacaran",
    description:
      "Di hari yang indah itu, akhirnya kami memutuskan untuk memulai hubungan yang lebih serius bersama-sama.",
  },
  {
    year: "2025",
    title: "Lamaran",
    description:
      "Dengan doa dan restu keluarga, akhirnya pinangan diterima. Kami siap untuk melangkah ke jenjang yang lebih serius.",
  },
  {
    year: "2026",
    title: "Menikah",
    description:
      "InsyaAllah, kami akan menyatukan cinta dalam ikatan suci pernikahan yang diberkahi Allah SWT.",
  },
]

export function LoveStorySection() {
  const { theme } = useTheme()

  return (
    <section className="relative bg-secondary py-20 md:py-28 overflow-hidden">
      <div className="relative z-10 mx-auto max-w-3xl px-6">
        <div className="flex flex-col items-center text-center mb-14">
          <SectionLabel>Our Journey</SectionLabel>
          <h2
            className={`mt-3 text-3xl md:text-4xl text-foreground ${
              theme === "classic" ? "font-serif italic" : "font-serif"
            }`}
          >
            Love Story
          </h2>
          <FloralDivider className="mt-4 w-full max-w-xs" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-border hidden md:block" />
          <div className="absolute left-6 top-0 bottom-0 w-px bg-border md:hidden" />

          <div className="flex flex-col gap-12">
            {loveStoryData.map((item, index) => (
              <div
                key={item.year}
                className={`relative flex items-start gap-6 md:gap-0 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Mobile dot */}
                <div className="relative z-10 shrink-0 md:hidden">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    theme === "classic"
                      ? "bg-accent/10 border-2 border-accent"
                      : "bg-primary/10 border-2 border-primary"
                  }`}>
                    <Heart className={`w-4 h-4 ${
                      theme === "classic" ? "text-accent" : "text-primary"
                    }`} />
                  </div>
                </div>

                {/* Content */}
                <div className={`flex-1 md:w-[calc(50%-2rem)] ${
                  index % 2 === 0 ? "md:text-right md:pr-10" : "md:text-left md:pl-10"
                }`}>
                  <span className={`text-xs tracking-[0.2em] uppercase ${
                    theme === "classic" ? "text-accent font-serif" : "text-primary"
                  }`}>
                    {item.year}
                  </span>
                  <h3 className={`mt-1 text-lg md:text-xl text-foreground ${
                    theme === "classic" ? "font-serif italic" : "font-serif"
                  }`}>
                    {item.title}
                  </h3>
                  <p className={`mt-2 text-sm leading-relaxed text-muted-foreground ${
                    theme === "classic" ? "font-serif" : ""
                  }`}>
                    {item.description}
                  </p>
                </div>

                {/* Desktop center dot */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-10">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    theme === "classic"
                      ? "bg-card border-2 border-accent shadow-sm"
                      : "bg-card border-2 border-primary shadow-sm"
                  }`}>
                    <Heart className={`w-4 h-4 ${
                      theme === "classic" ? "text-accent" : "text-primary"
                    }`} />
                  </div>
                </div>

                {/* Spacer for desktop */}
                <div className="hidden md:block md:w-[calc(50%-2rem)]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
