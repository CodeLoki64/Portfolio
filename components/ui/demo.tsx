"use client";

import { WakeGlyph } from "@/components/ui/background-ascii-wake";

export default function Demo() {
  return (
    <div className="relative min-h-screen w-full bg-background text-foreground">
      {/* WakeGlyph constrained to hero section and cards */}
      <WakeGlyph
        className="fixed inset-0 pointer-events-none z-10"
        interactiveSelector=".hero-section, .metric-card, .academic-card, .sem-box, .flip-card, .award-card, .timeline-card, .skill-category, .contact-card"
      />
    </div>
  );
}
