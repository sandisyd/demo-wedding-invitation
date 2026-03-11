"use client"

import { useState } from "react"
import { useTheme } from "@/lib/theme-context"
import { SectionLabel, FloralDivider, CornerOrnament } from "./ornaments"
import { Gift, Copy, Check, CreditCard, Landmark } from "lucide-react"

const giftAccounts = [
  {
    bank: "Bank Central Asia (BCA)",
    accountNumber: "1234567890",
    accountName: "Ahmad Rizky Pratama",
    icon: CreditCard,
  },
  {
    bank: "Bank Mandiri",
    accountNumber: "0987654321",
    accountName: "Sari Dewi Lestari",
    icon: Landmark,
  },
]

export function GiftSection() {
  const { theme } = useTheme()
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)

  const handleCopy = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedIndex(index)
      setTimeout(() => setCopiedIndex(null), 2000)
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement("textarea")
      textarea.value = text
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand("copy")
      document.body.removeChild(textarea)
      setCopiedIndex(index)
      setTimeout(() => setCopiedIndex(null), 2000)
    }
  }

  return (
    <section className="relative bg-secondary py-20 md:py-28 overflow-hidden">
      <div className="relative z-10 mx-auto max-w-xl px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <SectionLabel>Hadiah Pernikahan</SectionLabel>
          <h2
            className={`mt-3 text-3xl md:text-4xl text-foreground ${
              theme === "classic" ? "font-serif italic" : "font-serif"
            }`}
          >
            Wedding Gift
          </h2>
          <FloralDivider className="mt-4 w-full max-w-xs" />
          <p className={`mt-4 text-sm text-muted-foreground max-w-md ${
            theme === "classic" ? "font-serif" : ""
          }`}>
            Doa restu Anda merupakan karunia yang sangat berarti bagi kami.
            Namun jika Anda ingin memberikan tanda kasih, kami menyediakan informasi berikut.
          </p>
        </div>

        {/* Gift Icon */}
        <div className="flex justify-center mb-8">
          <div className={`w-16 h-16 flex items-center justify-center ${
            theme === "classic"
              ? "rounded-full border-2 border-accent/30 bg-card"
              : "rounded-2xl bg-primary/10"
          }`}>
            <Gift className={`w-7 h-7 ${theme === "classic" ? "text-accent" : "text-primary"}`} />
          </div>
        </div>

        {/* Bank Accounts */}
        <div className="flex flex-col gap-4">
          {giftAccounts.map((account, index) => {
            const Icon = account.icon
            return (
              <div
                key={account.accountNumber}
                className={`relative p-6 ${
                  theme === "classic"
                    ? "bg-card border border-accent/20 shadow-sm"
                    : "bg-card rounded-xl border border-border shadow-sm"
                }`}
              >
                {theme === "classic" && (
                  <>
                    <CornerOrnament position="top-left" />
                    <CornerOrnament position="top-right" />
                  </>
                )}

                <div className="flex items-start gap-4">
                  <div className={`shrink-0 w-10 h-10 flex items-center justify-center ${
                    theme === "classic"
                      ? "rounded-full border border-accent/20 bg-accent/5"
                      : "rounded-lg bg-primary/5"
                  }`}>
                    <Icon className={`w-5 h-5 ${theme === "classic" ? "text-accent" : "text-primary"}`} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium text-foreground ${
                      theme === "classic" ? "font-serif" : ""
                    }`}>
                      {account.bank}
                    </p>
                    <p className={`text-xs text-muted-foreground mt-0.5 ${
                      theme === "classic" ? "font-serif" : ""
                    }`}>
                      a.n. {account.accountName}
                    </p>

                    <div className="flex items-center gap-3 mt-3">
                      <code className={`text-lg font-medium tracking-wider text-foreground ${
                        theme === "classic" ? "font-serif" : "font-mono text-base"
                      }`}>
                        {account.accountNumber}
                      </code>

                      <button
                        onClick={() => handleCopy(account.accountNumber, index)}
                        className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs transition-all duration-300 ${
                          theme === "classic"
                            ? "border border-accent/30 text-accent hover:bg-accent hover:text-accent-foreground"
                            : "bg-primary/5 text-primary hover:bg-primary/10 rounded-md"
                        }`}
                        aria-label={`Copy account number ${account.accountNumber}`}
                      >
                        {copiedIndex === index ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Salin</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Gift Address */}
        <div className={`mt-6 p-6 text-center ${
          theme === "classic"
            ? "bg-card border border-accent/20"
            : "bg-card rounded-xl border border-border"
        }`}>
          <p className={`text-xs tracking-[0.15em] uppercase mb-2 ${
            theme === "classic" ? "text-accent font-serif" : "text-primary"
          }`}>
            Kirim Hadiah
          </p>
          <p className={`text-sm text-muted-foreground ${
            theme === "classic" ? "font-serif" : ""
          }`}>
            Jl. Raya Kebayoran No. 123, RT 05/RW 03
            <br />
            Kebayoran Baru, Jakarta Selatan 12160
          </p>
          <p className={`text-sm text-foreground font-medium mt-2 ${
            theme === "classic" ? "font-serif" : ""
          }`}>
            Ahmad Rizky Pratama
          </p>
        </div>
      </div>
    </section>
  )
}
