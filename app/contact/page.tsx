import React from "react";
import type { Metadata } from "next";
import ContactConsole from "@/components/ContactConsole";
import { DoodlePaperPlane, DoodleSpark } from "@/components/Doodles";
import { Reveal } from "@/components/MotionPrimitives";
import { profile } from "@/lib/data";

export const metadata: Metadata = {
  title: `Contact — ${profile.name}`,
  description: `Get in touch with ${profile.name} for internships, collaborations, and engineering projects.`,
};

export default function ContactPage() {
  return (
    <div className="bg-grid-matrix min-h-screen pt-28 pb-20 md:pt-36">
      <div className="mx-auto max-w-editorial px-4 sm:px-6">
        {/* Hero */}
        <Reveal className="relative mb-12 border-b border-white/[0.08] pb-12">
          <DoodlePaperPlane className="pointer-events-none absolute right-2 top-6 hidden h-14 w-20 text-primary/70 md:block" />
          <DoodleSpark className="pointer-events-none absolute right-28 top-2 hidden h-7 w-7 text-lime md:block" />

          <span className="editorial-pill mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            <span>{profile.availability}</span>
          </span>

          <h1 className="font-sans text-5xl font-light leading-[0.98] tracking-[-0.03em] text-primary sm:text-7xl">
            let&apos;s build
            <span className="block font-serif italic font-normal text-primary">
              something real
              <span className="ml-1 inline-block h-3.5 w-3.5 rounded-full bg-lime align-baseline sm:h-4 sm:w-4" />
            </span>
          </h1>

          <p className="mt-5 max-w-lg font-mono text-xs leading-relaxed text-muted sm:text-sm">
            Open to engineering internships, AI &amp; data collaborations,
            product builds, and good technical conversations.
          </p>
        </Reveal>

        <ContactConsole />
      </div>
    </div>
  );
}
