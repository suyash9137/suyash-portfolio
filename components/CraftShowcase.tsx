"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, BarChart3 } from "lucide-react";
import { disciplines, type Discipline } from "@/lib/data";
import { useLenis } from "./MotionPrimitives";

const RELATED_HREF: Record<Discipline["id"], string> = {
  "full-stack": "/work?view=list&filter=Full-Stack",
  "ai-ml": "/work?view=list&filter=AI%20%26%20ML",
  "data-science": "/work?view=list&filter=Data%20%26%20Systems",
  design: "/work?view=list&filter=Design",
};

const BACKDROP_WORD: Record<Discipline["id"], string> = {
  "full-stack": "FULL STACK",
  "ai-ml": "AI ENGINEER",
  "data-science": "DATA ANALYST",
  design: "DESIGNER",
};

const PILL_LABEL: Record<Discipline["id"], string> = {
  "full-stack": "Full stack",
  "ai-ml": "AI & ML",
  "data-science": "Data analyst",
  design: "UI/UX",
};

const AI_ORBIT_CHIPS = [
  { label: "Python", angle: -90 },
  { label: "Machine Learning", angle: -45 },
  { label: "RAG & Retrieval", angle: 0 },
  { label: "IoT Integration", angle: 45 },
  { label: "Generative Audio", angle: 90 },
  { label: "NLP Pipelines", angle: 135 },
  { label: "Model Eval", angle: 180 },
  { label: "Applied AI", angle: 225 },
];

function SlideFullStack({ d }: { d: Discipline }) {
  return (
    <div className="relative z-10 mx-auto my-auto grid w-full max-w-editorial grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
      {/* Left column */}
      <div className="lg:col-span-6">
        <p
          style={{ color: d.accentHex }}
          className="font-mono text-[11px] uppercase tracking-[0.18em]"
        >
          {d.tagline}
        </p>

        <h2 className="mt-3 font-sans text-3xl font-light tracking-[-0.02em] text-primary sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
          web apps, <em className="font-serif italic">backends</em> and
          databases.
        </h2>

        <div className="mt-8 space-y-1">
          {d.bullets.map((b, i) => (
            <div
              key={i}
              className="relative flex items-start gap-4 border-b border-white/10 py-3.5 font-mono text-xs text-primary/90 sm:text-[13px]"
            >
              <span
                style={{ color: d.accentHex }}
                className="relative shrink-0 font-semibold"
              >
                0{i + 1}
              </span>
              <span className="leading-relaxed">{b}</span>
              <span
                style={{ backgroundColor: d.accentHex }}
                className="absolute bottom-[-1px] left-0 h-[1.5px] w-14 opacity-70"
              />
            </div>
          ))}
        </div>

        <div className="mt-7">
          <Link
            href={RELATED_HREF[d.id]}
            style={{ color: d.accentHex }}
            className="editorial-link inline-flex items-center gap-2 whitespace-nowrap font-mono text-xs uppercase tracking-[0.16em]"
          >
            <span>See related work</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Right column: Browser -> API -> Database interactive node diagram */}
      <div className="flex items-center justify-center lg:col-span-6">
        <div className="w-full max-w-[500px] rounded-2xl border border-white/10 bg-[#0e2015]/85 p-5 shadow-[0_28px_70px_rgba(0,0,0,0.45)] backdrop-blur-sm sm:p-7">
          <div className="relative grid grid-cols-3 items-stretch gap-2.5 sm:gap-3.5">
            {/* Glowing connector line behind cards */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-1/2 h-[1.5px] -translate-y-1/2 bg-gradient-to-r from-[#7cf0b4]/20 via-[#d6ff3d]/80 to-[#7cf0b4]/20"
            />
            {[
              { title: "Browser", sub: "React / Next.js" },
              { title: "API", sub: "FastAPI / Workers" },
              { title: "Database", sub: "MongoDB / SQL" },
            ].map((node) => (
              <div
                key={node.title}
                className="relative z-10 flex flex-col items-center justify-center rounded-xl border border-[#7cf0b4]/25 bg-[#142a1d]/95 px-2.5 py-5 text-center transition-colors duration-300 hover:border-[#d6ff3d]/60 sm:px-3.5 sm:py-6"
              >
                <span className="mb-3 h-2 w-2 rounded-full bg-[#d6ff3d] shadow-[0_0_12px_#d6ff3d]" />
                <p className="font-mono text-xs font-semibold text-primary sm:text-sm">
                  {node.title}
                </p>
                <p className="mt-1 break-words font-mono text-[10px] leading-snug text-primary/65 sm:text-[11px]">
                  {node.sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SlideAI({
  d,
  reducedMotion,
}: {
  d: Discipline;
  reducedMotion: boolean;
}) {
  return (
    <div className="relative z-10 mx-auto my-auto flex w-full max-w-editorial flex-col items-center justify-center text-center">
      {/* Centered Orbital Container on >= sm */}
      <div className="relative flex w-full max-w-[660px] flex-col items-center justify-center py-6 sm:min-h-[470px] lg:min-h-[520px]">
        {/* Circular Orbit Ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[430px] w-[430px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-pink-300/20 sm:block lg:h-[520px] lg:w-[520px]"
        >
          {/* Orbiting Pill Chips (slow GPU rotation) */}
          <motion.div
            animate={reducedMotion ? undefined : { rotate: 360 }}
            transition={{
              duration: 56,
              repeat: Infinity,
              ease: "linear",
            }}
            className="relative h-full w-full"
          >
            {AI_ORBIT_CHIPS.map((chip) => {
              const rad = (chip.angle * Math.PI) / 180;
              const pctX = 50 + Math.cos(rad) * 50;
              const pctY = 50 + Math.sin(rad) * 50;
              return (
                <motion.div
                  key={chip.label}
                  animate={reducedMotion ? undefined : { rotate: -360 }}
                  transition={{
                    duration: 56,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{ left: `${pctX}%`, top: `${pctY}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-pink-300/25 bg-[#260c18]/95 px-3 py-1 font-mono text-[10px] text-primary/90 shadow-lg lg:text-[11px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ff9eb5]" />
                    <span>{chip.label}</span>
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Center Headline + Capability Pills + Link */}
        <div className="relative z-10 max-w-lg px-2">
          <p
            style={{ color: d.accentHex }}
            className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] sm:hidden"
          >
            {d.tagline}
          </p>

          <h2 className="font-serif text-4xl font-normal leading-[1.08] tracking-tight text-primary sm:text-5xl lg:text-[3.5rem]">
            models that{" "}
            <em className="relative inline-block italic text-[#ff9eb5]">
              solve
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-1 h-[3px] rounded-full bg-[#ff9eb5]"
              />
            </em>{" "}
            real problems.
          </h2>

          {/* 3 Capability Pills (2+1 centered wrap matching reference) */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            {d.bullets.map((item, idx) => (
              <span
                key={idx}
                className="rounded-full border border-pink-300/20 bg-[#210913]/90 px-4 py-2 font-mono text-[11px] leading-snug text-primary/90 shadow-md backdrop-blur-sm sm:text-xs"
              >
                {item}
              </span>
            ))}
          </div>

          {/* Mobile-only clean wrap of AI tool pills (avoids clipping orbit chips on 390px) */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-1.5 sm:hidden">
            {AI_ORBIT_CHIPS.slice(0, 6).map((chip) => (
              <span
                key={chip.label}
                className="inline-flex items-center gap-1.5 rounded-full border border-pink-300/25 bg-[#240b16] px-2.5 py-1 font-mono text-[10px] text-primary/85"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff9eb5]" />
                <span>{chip.label}</span>
              </span>
            ))}
          </div>

          <div className="mt-7">
            <Link
              href={RELATED_HREF[d.id]}
              style={{ color: d.accentHex }}
              className="editorial-link inline-flex items-center gap-2 whitespace-nowrap font-mono text-xs uppercase tracking-[0.16em]"
            >
              <span>See related work</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function SlideData({ d }: { d: Discipline }) {
  const bars = [
    { m: "JAN", h: 42 },
    { m: "FEB", h: 64 },
    { m: "MAR", h: 52 },
    { m: "APR", h: 82 },
    { m: "MAY", h: 72 },
    { m: "JUN", h: 98 },
  ];

  return (
    <div className="relative z-10 mx-auto my-auto grid w-full max-w-editorial grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
      {/* Left column: Eyebrow + Huge Glowing DATA + Subtitle + Related link */}
      <div className="lg:col-span-5">
        <p
          style={{ color: d.accentHex }}
          className="font-mono text-[11px] uppercase tracking-[0.18em]"
        >
          {d.tagline}
        </p>

        <h2
          className="mt-2 font-display text-[5rem] uppercase leading-[0.86] tracking-tight sm:text-[7rem] lg:text-[8.5rem]"
          style={{
            color: d.accentHex,
            textShadow: "0 6px 36px rgba(92, 225, 230, 0.38)",
          }}
        >
          DATA
        </h2>

        <p className="mt-4 font-mono text-base leading-relaxed text-primary/85 sm:text-xl">
          numbers into{" "}
          <em className="font-serif text-2xl italic text-primary sm:text-3xl">
            decisions
          </em>
          , clearly.
        </p>

        <div className="mt-7">
          <Link
            href={RELATED_HREF[d.id]}
            style={{ color: d.accentHex }}
            className="editorial-link inline-flex items-center gap-2 whitespace-nowrap font-mono text-xs uppercase tracking-[0.16em]"
          >
            <span>See related work</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Right column: ANALYTICS SKETCHPAD stacked above 3 numbered rows */}
      <div className="space-y-6 lg:col-span-7">
        <div className="rounded-2xl border border-cyan-300/20 bg-[#081326]/90 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:p-6">
          <div className="flex items-center justify-between font-mono text-[10px] tracking-widest text-[#5ce1e6]">
            <span className="inline-flex items-center gap-2">
              <BarChart3 className="h-3.5 w-3.5" />
              <span>ANALYTICS SKETCHPAD</span>
            </span>
            <span className="text-primary/50">PIPELINE · CADENCE</span>
          </div>

          <div className="relative mt-5 h-36 sm:h-44">
            {/* Horizontal subtle guide lines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 bottom-7 flex flex-col justify-between"
            >
              {[0, 1, 2, 3].map((line) => (
                <div
                  key={line}
                  className="w-full border-t border-dashed border-white/[0.06]"
                />
              ))}
            </div>

            {/* Curved cyan trend line + circle nodes */}
            <svg
              aria-hidden="true"
              viewBox="0 0 360 120"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-x-3 top-1 h-[calc(100%-26px)] w-[calc(100%-24px)]"
              fill="none"
            >
              <path
                d="M20 74 Q82 40 144 62 T260 32 T340 10"
                stroke="#5ce1e6"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {[
                [20, 74],
                [82, 50],
                [144, 62],
                [204, 48],
                [264, 30],
                [340, 10],
              ].map(([cx, cy], idx) => (
                <circle
                  key={idx}
                  cx={cx}
                  cy={cy}
                  r="4"
                  fill="#081326"
                  stroke="#5ce1e6"
                  strokeWidth="2.2"
                />
              ))}
            </svg>

            <div className="relative z-10 flex h-full items-end justify-between gap-2.5 border-b border-white/10 px-2 pb-1.5 sm:gap-4">
              {bars.map((bar) => (
                <div
                  key={bar.m}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                >
                  <div className="flex w-full flex-1 items-end justify-center">
                    <div
                      style={{ height: `${bar.h}%` }}
                      className="w-full max-w-[34px] rounded-t-md border border-[#5ce1e6]/75 bg-[#5ce1e6]/20"
                    />
                  </div>
                  <span className="font-mono text-[10px] text-muted">
                    {bar.m}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3 Numbered Rows stacked beneath Sketchpad */}
        <div className="space-y-1">
          {d.bullets.map((b, i) => (
            <div
              key={i}
              className="relative flex items-start gap-4 border-b border-white/10 py-3 font-mono text-xs text-primary/90 sm:text-[13px]"
            >
              <span style={{ color: d.accentHex }} className="shrink-0 font-semibold">
                0{i + 1}
              </span>
              <span>{b}</span>
              <span
                style={{ backgroundColor: d.accentHex }}
                className="absolute bottom-[-1px] left-0 h-[1.5px] w-14 opacity-70"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SlideDesign({ d }: { d: Discipline }) {
  return (
    <div className="relative z-10 mx-auto my-auto grid w-full max-w-editorial grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Left column: Headline + Handwritten script + Tilted paper strips + Craft Stickers */}
      <div className="lg:col-span-6">
        <p
          style={{ color: d.accentHex }}
          className="font-mono text-[11px] uppercase tracking-[0.18em]"
        >
          {d.tagline}
        </p>

        <h2 className="mt-2 font-serif text-4xl italic leading-[1.06] tracking-tight text-primary sm:text-5xl lg:text-[3.5rem]">
          interfaces with taste.
        </h2>

        <p className="mt-1.5 font-handwriting text-2xl text-[#f4b860] -rotate-1 sm:text-3xl">
          systems first, then feeling ↳
        </p>

        {/* Tilted Paper-Strip Bullets */}
        <div className="mt-5 space-y-2.5 max-w-md">
          {d.bullets.map((b, i) => (
            <div
              key={i}
              className={`relative rounded-sm bg-[#efe6d8] px-4 py-2.5 font-mono text-xs text-[#16161a] shadow-[4px_4px_0_rgba(0,0,0,0.35)] ${
                i === 0
                  ? "-rotate-1"
                  : i === 1
                  ? "rotate-[0.7deg]"
                  : "-rotate-[0.6deg]"
              }`}
            >
              <span
                aria-hidden="true"
                className="absolute -left-1.5 top-1/2 h-5 w-2.5 -translate-y-1/2 bg-[#dfd8c7]/80"
              />
              <span>✦ {b}</span>
            </div>
          ))}
        </div>

        {/* Craft Stickers Row */}
        <div className="mt-6">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-primary/60">
            CRAFT STICKERS:
          </p>
          <div className="flex flex-wrap gap-2">
            {d.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-[#f4b860]/30 bg-[#1a0f07]/85 px-3 py-1 font-mono text-[11px] text-primary/90"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <Link
            href={RELATED_HREF[d.id]}
            style={{ color: d.accentHex }}
            className="editorial-link inline-flex items-center gap-2 whitespace-nowrap font-mono text-xs uppercase tracking-[0.16em]"
          >
            <span>See related work</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Right column: 2x2 Staggered Specimen Cards (cleanly gridded on mobile & desktop) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
        {/* 1. SPECIMEN // 01 */}
        <div className="rounded-2xl bg-[#efe6d8] p-4 text-[#16161a] shadow-xl sm:-rotate-2 sm:p-5">
          <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-widest text-[#666]">
            <span>SPECIMEN // 01</span>
            <span>EDITORIAL</span>
          </div>
          <p className="mt-2 text-center font-serif text-4xl italic leading-none">
            Aa
          </p>
          <ul className="mt-3 space-y-0.5 font-mono text-[10px] text-[#3a3a40]">
            <li>Instrument Serif (400)</li>
            <li>Space Grotesk (700)</li>
            <li>JetBrains Mono (500)</li>
            <li>Anton Display (400)</li>
          </ul>
        </div>

        {/* 2. PALETTE // 5 SWATCHES */}
        <div className="rounded-2xl bg-[#efe6d8] p-4 text-[#16161a] shadow-xl sm:translate-y-2 sm:rotate-2 sm:p-5">
          <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-widest text-[#666]">
            <span>PALETTE // 5 SWATCHES</span>
            <span>HARMONY</span>
          </div>
          <div className="mt-3.5 grid grid-cols-5 gap-1.5">
            {[
              { hex: "#16161a", name: "Ink" },
              { hex: "#142a1d", name: "Forest" },
              { hex: "#2e0f1d", name: "Maroon" },
              { hex: "#24150b", name: "Espresso" },
              { hex: "#d6ff3d", name: "Lime" },
            ].map((sw) => (
              <div key={sw.name} className="text-center">
                <span
                  style={{ backgroundColor: sw.hex }}
                  className="block h-7 w-full rounded-md border border-black/15"
                />
                <span className="mt-1 block font-mono text-[8px] text-[#555]">
                  {sw.name}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-3 font-mono text-[10px] leading-snug text-[#444]">
            AA accessible contrast across every theme ground.
          </p>
        </div>

        {/* 3. CALIPERS // 8PX RHYTHM */}
        <div className="rounded-2xl bg-[#efe6d8] p-4 text-[#16161a] shadow-xl sm:-rotate-1 sm:p-5">
          <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-widest text-[#666]">
            <span>CALIPERS // 8PX RHYTHM</span>
            <span>1.618 φ</span>
          </div>
          <div className="mt-3.5 grid grid-cols-4 gap-1.5 text-center font-mono text-[10px]">
            <span className="rounded bg-black/5 py-1.5">8px</span>
            <span className="rounded bg-black/5 py-1.5">16px</span>
            <span className="rounded bg-black/5 py-1.5">24px</span>
            <span className="rounded bg-[#d6ff3d] py-1.5 font-bold">48px</span>
          </div>
          <div className="mt-3 h-1.5 w-full rounded-full bg-gradient-to-r from-[#f4b860] to-[#d6ff3d]" />
        </div>

        {/* 4. MOTION CURVE */}
        <div className="rounded-2xl bg-[#efe6d8] p-4 text-[#16161a] shadow-xl sm:translate-y-1 sm:rotate-2 sm:p-5">
          <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-widest text-[#666]">
            <span>MOTION CURVE</span>
            <span>[0.16, 1, 0.3, 1]</span>
          </div>
          <svg viewBox="0 0 180 56" className="mt-2 h-12 w-full" fill="none">
            <path
              d="M16 44 C32 10, 88 12, 164 12"
              stroke="#16161a"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="16" cy="44" r="4" fill="#f4b860" />
            <circle cx="164" cy="12" r="4" fill="#a8d818" />
          </svg>
          <p className="mt-1 font-mono text-[10px] text-[#444]">
            Spring inertia &amp; calibrated settle
          </p>
        </div>
      </div>
    </div>
  );
}

function DisciplineSlide({
  d,
  idx,
  total,
  backdropX,
  scrollCueOpacity,
  reducedMotion,
  onPrev,
  onNext,
}: {
  d: Discipline;
  idx: number;
  total: number;
  backdropX?: MotionValue<string>;
  scrollCueOpacity?: MotionValue<number>;
  reducedMotion: boolean;
  onPrev?: () => void;
  onNext?: () => void;
}) {
  return (
    <article
      data-discipline={d.id}
      className="relative flex min-h-[100svh] w-screen shrink-0 flex-col justify-between overflow-hidden px-4 pt-20 pb-24 sm:px-8 md:px-12 lg:h-[100svh] lg:pt-24 lg:pb-20"
    >
      {/* Top-left Metadata Stack (matches reference: ● LABEL above 0X / 04) */}
      <div className="mx-auto flex w-full max-w-editorial items-start justify-between gap-2 font-mono text-xs">
        <div>
          <div className="flex items-center gap-2 text-primary/90">
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: d.accentHex }}
            />
            <span className="uppercase tracking-[0.16em]">
              {d.craftTitle}
            </span>
          </div>
          <p className="mt-1 pl-4 text-xs tracking-wider">
            <span style={{ color: d.accentHex }} className="font-semibold">
              {d.index}
            </span>
            <span className="text-primary/45"> / 0{total}</span>
          </p>
        </div>

        {/* Mobile / Tablet inline prev-next controls */}
        {onPrev && onNext && (
          <div className="flex items-center gap-1.5 lg:hidden">
            <button
              type="button"
              onClick={onPrev}
              disabled={idx === 0}
              aria-label="Previous discipline"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/35 text-primary disabled:opacity-30"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={idx === total - 1}
              aria-label="Next discipline"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/35 text-primary disabled:opacity-30"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Giant Outlined Backdrop Word with Smooth Scroll-Linked Parallax */}
      <motion.div
        aria-hidden="true"
        style={backdropX ? { x: backdropX } : undefined}
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none overflow-hidden text-center"
      >
        <p className="font-display text-[21vw] uppercase leading-[0.82] tracking-tight text-outline-subtle md:text-[16vw]">
          {BACKDROP_WORD[d.id]}
        </p>
      </motion.div>

      {/* Slide Content Body */}
      <div className="my-auto py-4">
        {idx === 0 && <SlideFullStack d={d} />}
        {idx === 1 && <SlideAI d={d} reducedMotion={reducedMotion} />}
        {idx === 2 && <SlideData d={d} />}
        {idx === 3 && <SlideDesign d={d} />}
      </div>

      {/* Bottom Tech Stack Strip (right-aligned on Slide 04, left-aligned on Slides 01-03) */}
      <div
        className={`mx-auto flex w-full max-w-editorial flex-wrap items-center gap-4 border-t border-white/10 pt-3 font-mono text-[11px] text-primary/70 sm:text-xs ${
          idx === 3 ? "justify-end" : "justify-between"
        }`}
      >
        <span className={idx === 3 ? "text-right" : ""}>
          {d.tools.join(" / ")}
        </span>
        {idx === 0 && scrollCueOpacity && (
          <motion.span
            style={{ opacity: scrollCueOpacity }}
            className="hidden text-[11px] tracking-widest text-primary/55 lg:inline"
          >
            SCROLL ↓
          </motion.span>
        )}
      </div>
    </article>
  );
}

export default function CraftShowcase() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const mobileWrapRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const prefersReduced = useReducedMotion() ?? false;
  const [activeIdx, setActiveIdx] = useState(0);
  const [pillVisible, setPillVisible] = useState(true);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  // Calibrated spring smoothing for continuous physical weight (zero React re-renders per frame)
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: prefersReduced ? 1000 : 120,
    damping: prefersReduced ? 100 : 24,
    mass: 0.3,
    restDelta: 0.0005,
  });

  const activeProgress = prefersReduced ? scrollYProgress : smoothProgress;

  const trackX = useTransform(
    activeProgress,
    [0, 1],
    ["0vw", `-${(disciplines.length - 1) * 100}vw`]
  );

  // Subtle horizontal parallax counter-shift for the giant backdrop text
  const backdropX = useTransform(activeProgress, [0, 1], ["3vw", "-9vw"]);
  const scrollCueOpacity = useTransform(activeProgress, [0, 0.06], [1, 0]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) return;
    const next = Math.min(
      disciplines.length - 1,
      Math.max(0, Math.round(latest * (disciplines.length - 1)))
    );
    setActiveIdx((prev) => (prev !== next ? next : prev));
    // Hide bottom pill bar smoothly when runway unpins into Footer
    setPillVisible(latest < 0.995);
  });

  const goToDiscipline = useCallback(
    (idx: number, immediate = false) => {
      const clamped = Math.max(0, Math.min(disciplines.length - 1, idx));
      setActiveIdx(clamped);
      setPillVisible(true);

      if (stickyRef.current) stickyRef.current.scrollLeft = 0;
      if (mobileWrapRef.current) mobileWrapRef.current.scrollLeft = 0;

      if (
        typeof window !== "undefined" &&
        window.innerWidth >= 1024 &&
        runwayRef.current
      ) {
        const rect = runwayRef.current.getBoundingClientRect();
        const runwayTop = rect.top + window.scrollY;
        const scrollable = Math.max(
          1,
          runwayRef.current.offsetHeight - window.innerHeight
        );
        const targetY =
          runwayTop + (clamped / (disciplines.length - 1)) * scrollable;

        if (lenis) {
          lenis.scrollTo(targetY, {
            immediate,
            duration: immediate ? 0 : 1.0,
          });
        } else {
          window.scrollTo({
            top: targetY,
            behavior: immediate ? "auto" : "smooth",
          });
        }
      }
    },
    [lenis]
  );

  // Hash anchor sync (/craft#full-stack, #ai-ml, #data-science, #design)
  useEffect(() => {
    const syncFromHash = () => {
      if (stickyRef.current) stickyRef.current.scrollLeft = 0;
      if (mobileWrapRef.current) mobileWrapRef.current.scrollLeft = 0;

      const hash = window.location.hash.replace("#", "");
      if (!hash) return;
      const idx = disciplines.findIndex((d) => d.id === hash);
      if (idx !== -1) {
        setTimeout(() => goToDiscipline(idx, true), 40);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [goToDiscipline]);

  // Keyboard Left/Right navigation across disciplines
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === "ArrowRight") {
        goToDiscipline(activeIdx + 1);
      } else if (e.key === "ArrowLeft") {
        goToDiscipline(activeIdx - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIdx, goToDiscipline]);

  return (
    <div className="relative bg-base">
      <h1 className="sr-only">Craft &amp; Engineering Disciplines</h1>

      {/* DESKTOP: 540svh (600vh feel) Scroll-driven Continuous Horizontal Filmstrip */}
      <div ref={runwayRef} className="relative hidden h-[520svh] lg:block">
        <div
          ref={stickyRef}
          className="sticky top-0 h-[100svh] w-full overflow-hidden"
        >
          <motion.div
            style={{
              x: trackX,
              backgroundImage:
                "linear-gradient(90deg, #142a1d 0%, #142a1d 19%, #2e0f1d 31%, #2e0f1d 44%, #0b1a33 56%, #0b1a33 69%, #24150b 81%, #24150b 100%)",
            }}
            className="relative flex h-full w-[400vw] will-change-transform"
          >
            {/* Continuous Architectural Square Grid Overlay across all 400vw */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.045]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
                backgroundSize: "44px 44px",
              }}
            />

            {disciplines.map((d, idx) => (
              <DisciplineSlide
                key={d.id}
                d={d}
                idx={idx}
                total={disciplines.length}
                backdropX={backdropX}
                scrollCueOpacity={idx === 0 ? scrollCueOpacity : undefined}
                reducedMotion={prefersReduced}
              />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Reference-matched 96px dark transition gap before Footer on desktop */}
      <div className="hidden h-24 bg-base lg:block" />

      {/* MOBILE / TABLET (<1024px): Smooth Horizontal Carousel with Clean Per-Slide Gradient */}
      <div ref={mobileWrapRef} className="relative overflow-hidden lg:hidden">
        <motion.div
          animate={{ x: `-${activeIdx * 100}vw` }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          style={{
            backgroundImage:
              "linear-gradient(90deg, #142a1d 0%, #142a1d 25%, #2e0f1d 25%, #2e0f1d 50%, #0b1a33 50%, #0b1a33 75%, #24150b 75%, #24150b 100%)",
          }}
          className="relative flex w-[400vw]"
        >
          {disciplines.map((d, idx) => (
            <DisciplineSlide
              key={d.id}
              d={d}
              idx={idx}
              total={disciplines.length}
              reducedMotion={prefersReduced}
              onPrev={() => goToDiscipline(activeIdx - 1)}
              onNext={() => goToDiscipline(activeIdx + 1)}
            />
          ))}
        </motion.div>
      </div>

      {/* Sticky Bottom Discipline Pill Switcher */}
      <nav
        aria-label="Craft disciplines"
        className={`pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center px-3 transition-all duration-300 ${
          pillVisible
            ? "translate-y-0 opacity-100"
            : "translate-y-12 opacity-0"
        }`}
      >
        <div className="pointer-events-auto relative flex items-center gap-0.5 rounded-full border border-white/15 bg-[#16161a]/92 p-1.5 shadow-2xl backdrop-blur-md sm:gap-1">
          {disciplines.map((d, idx) => {
            const active = activeIdx === idx;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => goToDiscipline(idx)}
                className={`relative whitespace-nowrap rounded-full px-3 py-1.5 font-mono text-[10px] transition-colors sm:px-4 sm:text-[11px] ${
                  active
                    ? "text-primary font-semibold"
                    : "text-muted hover:text-primary"
                }`}
              >
                <span>{PILL_LABEL[d.id]}</span>
                {active && (
                  <motion.span
                    layoutId="craft-pill-underline"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-x-3 bottom-0.5 h-0.5 rounded-full"
                    style={{ backgroundColor: d.accentHex }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
