"use client";

import { useTheme } from "@/lib/theme-context";
import { SectionLabel, FloralDivider, CornerOrnament } from "./ornaments";
import Image from "next/image";

function CoupleCard({
  name,
  fullName,
  parentInfo,
  imageSrc,
  imageAlt,
  order,
}: {
  name: string;
  fullName: string;
  parentInfo: { father: string; mother: string };
  imageSrc: string;
  imageAlt: string;
  order: "first" | "second";
}) {
  const { theme } = useTheme();

  return (
    <div className="flex flex-col items-center text-center">
      {/* Photo */}
      <div
        className={`relative mb-6 overflow-hidden ${
          theme === "classic"
            ? "w-48 h-48 md:w-56 md:h-56 rounded-full border-4 border-accent/30 shadow-xl"
            : "w-44 h-44 md:w-52 md:h-52 rounded-2xl shadow-lg"
        }`}
      >
        <Image src={imageSrc} alt={imageAlt} fill className="object-cover" />
        {theme === "classic" && (
          <div className="absolute inset-0 rounded-full ring-2 ring-accent/10 ring-offset-4 ring-offset-background" />
        )}
      </div>

      {/* Name */}
      <h3
        className={`text-2xl md:text-3xl text-foreground mb-2 `}
        style={{ fontFamily: "Allura, cursive" }}
      >
        {fullName}
      </h3>

      {/* Role Label */}
      <p
        className={`text-xs tracking-[0.2em] uppercase mb-3 ${
          theme === "classic" ? "text-accent font-serif" : "text-primary"
        }`}
      >
        {order === "first" ? "Mempelai Pria" : "Mempelai Wanita"}
      </p>

      {/* Parent Info */}
      <div
        className={`text-sm leading-relaxed ${
          theme === "classic"
            ? "font-serif text-muted-foreground"
            : "text-muted-foreground"
        }`}
      >
        <p>{order === "first" ? "Putra" : "Putri"} dari</p>
        <p className="mt-1 text-foreground font-medium">
          Bapak {parentInfo.father}
        </p>
        <p className="text-muted-foreground">&</p>
        <p className="text-foreground font-medium">Ibu {parentInfo.mother}</p>
      </div>
    </div>
  );
}

export function CoupleSection() {
  const { theme } = useTheme();

  return (
    <section className="relative bg-secondary py-20 md:py-28 overflow-hidden">
      <CornerOrnament position="top-left" />
      <CornerOrnament position="top-right" />

      <div className="relative z-10 mx-auto max-w-4xl px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <SectionLabel>Bride & Groom</SectionLabel>
          <h2
            className={`mt-3 text-3xl md:text-4xl text-foreground ${
              theme === "classic" ? "font-serif italic" : "font-serif"
            }`}
          >
            Pengantin
          </h2>
          <FloralDivider className="mt-4 w-full max-w-xs" />
        </div>

        {/* Couple Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          <CoupleCard
            name="Ahmad"
            fullName="Ahmad Rizky Pratama, S.Kom"
            parentInfo={{ father: "H. Sudirman", mother: "Hj. Aminah" }}
            imageSrc="/images/groom.jpg"
            imageAlt="Photo of the groom Ahmad Rizky"
            order="first"
          />

          {/* Divider for mobile */}
          <div className="flex items-center justify-center md:hidden">
            <div className="h-px w-16 bg-border" />
            {theme === "classic" ? (
              <span className="mx-4 text-accent text-2xl font-serif italic">
                &
              </span>
            ) : (
              <span className="mx-4 text-primary text-lg">&</span>
            )}
            <div className="h-px w-16 bg-border" />
          </div>

          <CoupleCard
            name="Sari"
            fullName="Sari Dewi Lestari, S.Pd"
            parentInfo={{
              father: "H. Bambang Supriadi",
              mother: "Hj. Kartini",
            }}
            imageSrc="/images/bride.jpg"
            imageAlt="Photo of the bride Sari Dewi"
            order="second"
          />
        </div>
      </div>
    </section>
  );
}
