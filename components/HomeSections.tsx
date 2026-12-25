"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { profile } from "@/lib/data";
import { Reveal } from "./MotionPrimitives";

const introWords = [
  { text: "I'm" },
  { text: "Suyash," },
  { text: "a" },
  { text: "full-stack" },
  { text: "developer" },
  { text: "and" },
  { text: "AI & ML", italic: true },
  { text: "engineer", italic: true },
  { text: "who" },
  { text: "also" },
  { text: "designs." },
  { text: "I" },
  { text: "build" },
  { text: "systems" },
  { text: "that" },
  { text: "work," },
  { text: "then" },
  { text: "make" },
  { text: "them" },
  { text: "feel good.", italic: true },
];

export function StickyIntroSection() {
  const runwayRef = useRef<HTMLElement>(null);
  const [litCount, setLitCount] = useState<number>(3);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start 0.75", "end 0.9"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next = Math.max(
      2,
      Math.min(introWords.length, Math.round(latest * introWords.length))
    );
    setLitCount((prev) => (next !== prev ? next : prev));
  });

  return (
    <section
      id="intro"
      ref={runwayRef}
      className="relative min-h-[145svh] sm:min-h-[165svh]"
    >
      <div className="sticky top-0 flex min-h-[100svh] items-center px-4 py-20 sm:px-6">
        <div className="mx-auto w-full max-w-editorial">
          <div className="mx-auto max-w-4xl">
            <Reveal>
              <span className="editorial-pill mb-8">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                <span>HELLO</span>
              </span>
            </Reveal>

            <h2 className="text-[clamp(26px,6.5vw,38px)] leading-[1.16] tracking-[-0.025em] md:max-w-[22ch] md:text-[clamp(34px,4.4vw,68px)]">
              {introWords.map((w, i) => {
                const isLit = i < litCount;
                return (
                  <span
                    key={`${w.text}-${i}`}
                    className={`transition-opacity duration-300 ${
                      isLit ? "opacity-100" : "opacity-25"
                    } ${
                      w.italic
                        ? "font-serif italic text-primary"
                        : "font-sans font-light text-primary"
                    }`}
                  >
                    {w.text}{" "}
                  </span>
                );
              })}
            </h2>

            <Reveal delay={0.08} className="mt-10">
              <Link href="/about" className="lime-cta whitespace-nowrap">
                <span>More about me</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeClosingCta() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <section className="flex min-h-[75svh] flex-col items-center justify-center border-t border-white/[0.06] bg-[#0e1016] px-6 py-20 text-center">
      <Reveal className="mx-auto max-w-3xl">
        <h2 className="font-sans text-[clamp(34px,5.2vw,66px)] font-light leading-[1.06] tracking-[-0.03em] text-primary">
          got something to
          <span className="block">
            build?{" "}
            <em className="font-serif italic font-normal text-primary">
              let&apos;s talk.
            </em>
          </span>
        </h2>

        <p className="mx-auto mt-5 max-w-md font-mono text-xs leading-relaxed text-muted">
          {profile.availability}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-lime px-6 py-3.5 font-mono text-xs font-semibold text-ink shadow-xl shadow-lime/15 transition-transform duration-200 hover:-translate-y-0.5 sm:text-sm"
          >
            <span>start a conversation</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          <Link
            href="/work"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-transparent px-5 py-3.5 font-mono text-xs text-primary transition-colors hover:border-lime hover:bg-lime/10 sm:text-sm"
          >
            <span>View work archive</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <Link
            href="/craft"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-transparent px-5 py-3.5 font-mono text-xs text-primary transition-colors hover:border-lime hover:bg-lime/10 sm:text-sm"
          >
            <span>Craft reel</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#1a1d2b] px-4 py-2 font-mono text-xs text-[#d0d3e2] transition-colors hover:border-white/25 hover:text-primary"
          >
            <span>{profile.email}</span>
            {copied ? (
              <Check className="h-3.5 w-3.5 text-lime" />
            ) : (
              <Copy className="h-3.5 w-3.5 opacity-75" />
            )}
          </button>
        </div>
      </Reveal>
    </section>
  );
}
