"use client";

import { useState } from "react";
import { useTheme } from "@/lib/theme-context";
import Image from "next/image";

interface CoverSectionProps {
  onOpen: () => void;
}

export function CoverSection({ onOpen }: CoverSectionProps) {
  const { theme } = useTheme();
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    setIsOpening(true);
    setTimeout(() => onOpen(), 800);
  };

  return (
    <section
      className={`fixed inset-0 z-40 flex items-center justify-center transition-all duration-800 ${
        isOpening ? "opacity-0 scale-110" : "opacity-100 scale-100"
      }`}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-couple.jpg"
          alt="Wedding couple"
          fill
          className="object-cover"
          priority
        />
        <div
          className={`absolute inset-0 ${
            theme === "classic"
              ? "bg-gradient-to-b from-black/60 via-black/40 to-black/70"
              : "bg-gradient-to-b from-black/50 via-black/30 to-black/60"
          }`}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        {theme === "classic" && (
          <p className="font-serif text-sm tracking-[0.4em] uppercase text-white/70 mb-6">
            The Wedding of
          </p>
        )}

        {theme === "modern" ? (
          <>
            <p className="text-sm tracking-[0.3em] uppercase text-white/70 mb-4">
              We are getting married
            </p>
            <h1
              className="text-5xl md:text-7xl text-white tracking-tight"
              style={{ fontFamily: "Allura, cursive" }}
            >
              Ahmad
            </h1>
            <div className="flex items-center gap-4 my-3">
              <div className="h-px w-12 bg-white/40" />
              <span className="text-white/80 text-lg">&</span>
              <div className="h-px w-12 bg-white/40" />
            </div>
            <h1
              className=" text-5xl md:text-7xl text-white tracking-tight"
              style={{ fontFamily: "Allura, cursive" }}
            >
              Sari
            </h1>
            <p className="mt-6 text-white/60 text-sm tracking-widest">
              25 . 08 . 2026
            </p>
          </>
        ) : (
          <>
            <h1 className="font-serif text-6xl md:text-8xl text-white italic">
              Ahmad
            </h1>
            <div className="flex items-center gap-6 my-4">
              <svg
                width="60"
                height="12"
                viewBox="0 0 60 12"
                fill="none"
                className="text-[#C9A84C]"
              >
                <path
                  d="M0 6C10 6 10 1 20 1C30 1 30 11 40 11C50 11 50 6 60 6"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </svg>
              <span className="text-[#C9A84C] text-2xl font-serif italic">
                &
              </span>
              <svg
                width="60"
                height="12"
                viewBox="0 0 60 12"
                fill="none"
                className="text-[#C9A84C]"
              >
                <path
                  d="M0 6C10 6 10 11 20 11C30 11 30 1 40 1C50 1 50 6 60 6"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </svg>
            </div>
            <h1 className="font-serif text-6xl md:text-8xl text-white italic">
              Sari
            </h1>
            <p className="mt-6 text-[#C9A84C] text-sm tracking-[0.4em] uppercase font-serif">
              25 Agustus 2026
            </p>
          </>
        )}

        <p className="mt-4 text-white/50 text-xs tracking-wider">
          Kepada Yth. Bapak/Ibu/Saudara/i
        </p>
        <p className="text-white/70 text-sm mt-1 font-medium">Tamu Undangan</p>

        <button
          onClick={handleOpen}
          className={`mt-8 px-8 py-3 text-sm tracking-[0.2em] uppercase transition-all duration-300 ${
            theme === "classic"
              ? "border border-[#C9A84C] text-[#C9A84C] hover:bg-[#C9A84C] hover:text-white font-serif"
              : "bg-white/10 backdrop-blur-sm text-white border border-white/20 hover:bg-white/20 rounded-full"
          }`}
        >
          Buka Undangan
        </button>
      </div>
    </section>
  );
}
