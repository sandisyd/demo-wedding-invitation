"use client"

import { useState } from "react"
import { ThemeProvider } from "@/lib/theme-context"
import { ThemeSwitcher } from "@/components/wedding/theme-switcher"
import { CoverSection } from "@/components/wedding/cover-section"
import { OpeningSection } from "@/components/wedding/opening-section"
import { CoupleSection } from "@/components/wedding/couple-section"
import { EventSection } from "@/components/wedding/event-section"
import { LoveStorySection } from "@/components/wedding/love-story-section"
import { CountdownSection } from "@/components/wedding/countdown-section"
import { GallerySection } from "@/components/wedding/gallery-section"
import { RsvpSection } from "@/components/wedding/rsvp-section"
import { GiftSection } from "@/components/wedding/gift-section"
import { FooterSection } from "@/components/wedding/footer-section"
import { Navigation } from "@/components/wedding/navigation"

export default function WeddingInvitation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <ThemeProvider>
      <main className="relative">
        {/* Theme Switcher - always visible */}
        <ThemeSwitcher />

        {/* Cover / Envelope */}
        {!isOpen && <CoverSection onOpen={() => setIsOpen(true)} />}

        {/* Main Content */}
        {isOpen && (
          <div className="animate-in fade-in duration-1000">
            <Navigation />

            <div id="opening">
              <OpeningSection />
            </div>

            <div id="couple">
              <CoupleSection />
            </div>

            <div id="event">
              <EventSection />
            </div>

            <div id="story">
              <LoveStorySection />
            </div>

            <div id="countdown">
              <CountdownSection />
            </div>

            <div id="gallery">
              <GallerySection />
            </div>

            <div id="rsvp">
              <RsvpSection />
            </div>

            <div id="gift">
              <GiftSection />
            </div>

            <FooterSection />
          </div>
        )}
      </main>
    </ThemeProvider>
  )
}
