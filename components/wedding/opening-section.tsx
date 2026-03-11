"use client";

import { useTheme } from "@/lib/theme-context";
import { FloralDivider, SectionLabel, CornerOrnament } from "./ornaments";

export function OpeningSection() {
  const { theme } = useTheme();

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-background overflow-hidden py-20">
      <CornerOrnament position="top-left" />
      <CornerOrnament position="top-right" />
      <CornerOrnament position="bottom-left" />
      <CornerOrnament position="bottom-right" />

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-2xl mx-auto">
        <SectionLabel>The Wedding of</SectionLabel>

        <FloralDivider className="my-6 w-full" />

        {/* Bismillah */}
        <p
          className={`text-sm leading-relaxed text-muted-foreground mb-8 max-w-md ${
            theme === "classic" ? "font-serif" : ""
          }`}
        >
          Bismillahirrahmanirrahim
        </p>

        <p
          className={`text-sm leading-relaxed text-muted-foreground mb-10 max-w-md ${
            theme === "classic" ? "font-serif text-base" : ""
          }`}
        >
          Assalamu&apos;alaikum Warahmatullahi Wabarakatuh
          <br />
          <br />
          Maha suci Allah yang telah menciptakan makhluk-Nya berpasang-pasangan.
          Ya Allah, perkenankanlah kami merangkaikan kasih sayang yang Kau
          ciptakan di antara putra-putri kami.
        </p>

        {/* Couple Names Large */}
        <div className="flex flex-col items-center gap-2">
          <h2
            className={`text-4xl md:text-6xl text-foreground`}
            style={{ fontFamily: "Allura, cursive" }}
          >
            Ahmad Rizky
          </h2>
          <div className="flex items-center gap-4 my-2">
            {theme === "classic" ? (
              <span className="text-accent text-3xl font-serif italic">&</span>
            ) : (
              <>
                <div className="h-px w-8 bg-primary/30" />
                <span className="text-primary text-xl">&</span>
                <div className="h-px w-8 bg-primary/30" />
              </>
            )}
          </div>
          <h2
            className={`text-4xl md:text-6xl text-foreground `}
            style={{ fontFamily: "Allura, cursive" }}
          >
            Sari Dewi
          </h2>
        </div>

        <FloralDivider className="my-8 w-full" />

        <p
          className={`text-sm text-muted-foreground ${
            theme === "classic" ? "font-serif" : ""
          }`}
        >
          Minggu, 25 Agustus 2026
        </p>
      </div>
    </section>
  );
}
