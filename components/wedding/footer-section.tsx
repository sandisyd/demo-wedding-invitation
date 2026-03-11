"use client";

import { useTheme } from "@/lib/theme-context";
import { FloralDivider } from "./ornaments";
import { Heart } from "lucide-react";

export function FooterSection() {
  const { theme } = useTheme();

  return (
    <footer className="relative bg-background py-16 overflow-hidden">
      <div className="relative z-10 mx-auto max-w-lg px-6">
        <div className="flex flex-col items-center text-center">
          <FloralDivider className="w-full max-w-xs mb-8" />

          <p
            className={`text-sm leading-relaxed text-muted-foreground mb-6 max-w-sm ${
              theme === "classic" ? "font-serif text-base" : ""
            }`}
          >
            Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
            Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.
          </p>

          <p
            className={`text-sm text-muted-foreground mb-2 ${
              theme === "classic" ? "font-serif" : ""
            }`}
          >
            Wassalamu&apos;alaikum Warahmatullahi Wabarakatuh
          </p>

          <div className="flex items-center gap-3 mt-6 mb-4">
            <div className="h-px w-8 bg-border" />
            <Heart
              className={`w-4 h-4 ${theme === "classic" ? "text-accent" : "text-primary"}`}
            />
            <div className="h-px w-8 bg-border" />
          </div>

          <p
            className={`text-foreground text-2xl `}
            style={{ fontFamily: "Allura, cursive" }}
          >
            Ahmad & Sari
          </p>

          <p className="mt-8 text-xs text-muted-foreground/50 tracking-wider">
            Wedding Invitation 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
