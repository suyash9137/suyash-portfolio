"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin, Menu, X } from "lucide-react";
import { profile } from "@/lib/data";
import { EASE_EDITORIAL, useLenis } from "./MotionPrimitives";

const heroLinks = [
  { label: "Work", href: "/work" },
  { label: "Craft", href: "/craft" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function HomeHero() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lenis = useLenis();

  const handleScrollToIntro = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo("#intro", { duration: 1.1 });
    } else {
      document.getElementById("intro")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative bg-[#f2f1f7] p-2 sm:p-3 md:p-4">
      <div className="relative flex min-h-[calc(100svh-16px)] sm:min-h-[calc(100svh-32px)] flex-col items-center justify-between overflow-hidden rounded-[24px] sm:rounded-[32px] bg-dot-matrix px-4 pt-20 pb-14 sm:px-8 sm:pt-24 sm:pb-16">
        {/* TOP NOTCHED HEADER INSIDE HERO FRAME (matches reference scrollY=0) */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-start justify-between">
          {/* Desktop Left White Tab */}
          <div className="pointer-events-auto hidden md:flex items-center bg-[#f2f1f7] pl-4 pr-6 py-2.5 rounded-br-[22px] shadow-sm">
            <Link
              href="/"
              className="group flex items-center gap-2.5 text-[#16161a]"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#16161a] font-mono text-xs font-bold text-[#f2f1f7] transition-transform duration-200 group-hover:scale-105">
                {profile.initials[0]}
              </span>
              <span className="font-sans text-[13px] font-semibold tracking-tight">
                {profile.name}
              </span>
            </Link>
          </div>

          {/* Desktop Center Dark Cutout Notch */}
          <nav
            aria-label="Hero primary navigation"
            className="pointer-events-auto hidden md:flex items-center gap-6 px-6 py-3"
          >
            {heroLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="editorial-link font-sans text-[13px] text-primary/85 transition-colors hover:text-lime"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Right White Tab */}
          <div className="pointer-events-auto hidden md:flex items-center bg-[#f2f1f7] pl-6 pr-4 py-2.5 rounded-bl-[22px] shadow-sm">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#16161a] px-4 py-1.5 font-mono text-[12px] font-semibold text-[#f2f1f7] transition-colors hover:bg-lime hover:text-ink"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile Centered White Notch */}
          <div className="pointer-events-auto mx-auto flex w-[84%] max-w-[330px] items-center justify-between rounded-b-[20px] bg-[#f2f1f7] px-4 py-2.5 text-[#16161a] shadow-md md:hidden">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#16161a] font-mono text-xs font-bold text-[#f2f1f7]">
                {profile.initials[0]}
              </span>
              <span className="font-sans text-[13px] font-semibold">
                {profile.name}
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label="Open hero navigation menu"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-[#16161a] hover:bg-black/5"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Hero Menu Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
              className="absolute inset-x-4 top-16 z-40 rounded-2xl border border-white/15 bg-[#18181e]/95 p-4 shadow-2xl backdrop-blur-xl md:hidden"
            >
              <nav className="flex flex-col gap-1.5">
                {heroLinks.map((item, idx) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-xl px-3.5 py-2.5 font-mono text-xs text-primary/90 hover:bg-white/10"
                  >
                    0{idx + 1} // {item.label}
                  </Link>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Decorative Clouds & Doodles Layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {/* Subtle Hero Clouds */}
          <svg
            viewBox="0 0 120 60"
            className="hidden sm:block absolute left-[24%] top-[16%] h-12 w-24 text-white/[0.12]"
            fill="none"
          >
            <path
              d="M20 46 H94 C104 46, 110 38, 108 30 C106 22, 97 19, 90 22 C86 10, 72 6, 61 12 C52 6, 36 10, 32 24 C22 22, 12 28, 12 37 C12 43, 16 46, 20 46 Z"
              stroke="currentColor"
              strokeWidth="2.5"
            />
          </svg>
          <svg
            viewBox="0 0 120 60"
            className="hidden sm:block absolute right-[21%] top-[13%] h-12 w-24 text-white/[0.12]"
            fill="none"
          >
            <path
              d="M20 46 H94 C104 46, 110 38, 108 30 C106 22, 97 19, 90 22 C86 10, 72 6, 61 12 C52 6, 36 10, 32 24 C22 22, 12 28, 12 37 C12 43, 16 46, 20 46 Z"
              stroke="currentColor"
              strokeWidth="2.5"
            />
          </svg>

          {/* Subtle + marks */}
          <span className="hidden md:block absolute left-[45%] top-[12%] font-mono text-lg text-white/25">
            +
          </span>
          <span className="hidden md:block absolute right-[20%] top-[36%] font-mono text-lg text-white/25">
            +
          </span>
          <span className="hidden lg:block absolute right-[3%] top-[51%] font-mono text-lg text-white/25">
            +
          </span>

          {/* Top-left pink pill circle */}
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="hidden lg:block absolute left-[5.5%] top-[14%] h-10 w-14 rounded-full bg-[#ff9eb5] border-2 border-[#16161a] shadow-[3px_3px_0_#f2f1f7]"
          />

          {/* Top-right lime circle */}
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="hidden lg:block absolute right-[5.5%] top-[14%] h-11 w-11 rounded-full bg-lime border-2 border-[#16161a]"
          />

          {/* Left 4-point lime star */}
          <motion.svg
            animate={{ rotate: [0, 10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            viewBox="0 0 48 48"
            className="hidden lg:block absolute left-[8%] top-[28%] h-11 w-11 text-lime"
            fill="none"
          >
            <path
              d="M24 4 L28 20 L44 24 L28 28 L24 44 L20 28 L4 24 L20 20 Z"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </motion.svg>

          {/* Right 4-point lime star */}
          <motion.svg
            animate={{ rotate: [0, -10, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
            viewBox="0 0 48 48"
            className="hidden lg:block absolute right-[13%] top-[21%] h-9 w-9 text-lime"
            fill="none"
          >
            <path
              d="M24 4 L28 20 L44 24 L28 28 L24 44 L20 28 L4 24 L20 20 Z"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </motion.svg>

          {/* Spiral + Handwritten "ship it ->" */}
          <div className="hidden lg:flex flex-col items-start absolute left-[5%] top-[43%] text-primary/75">
            <svg viewBox="0 0 60 60" className="ml-16 h-12 w-12" fill="none">
              <path
                d="M30 30 C30 25, 36 25, 36 30 C36 38, 22 38, 22 29 C22 18, 42 18, 42 30 C42 44, 15 44, 15 28"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
            <span className="font-handwriting text-3xl -rotate-6 text-primary/80">
              ship it →
            </span>
          </div>

          {/* Pink Rocket */}
          <motion.svg
            animate={{ y: [0, -8, 0], x: [0, 3, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            viewBox="0 0 64 96"
            className="hidden lg:block absolute left-[9%] bottom-[22%] h-20 w-14 text-[#ff9eb5]"
            fill="none"
          >
            <path
              d="M32 10 C42 24, 44 44, 40 58 L24 58 C20 44, 22 24, 32 10 Z"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <circle cx="32" cy="34" r="5" stroke="currentColor" strokeWidth="2.5" />
            <path d="M24 46 L15 58 L24 56" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M40 46 L49 58 L40 56" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M32 66 L32 88" stroke="currentColor" strokeWidth="2.5" strokeDasharray="4 6" strokeLinecap="round" />
          </motion.svg>

          {/* Bottom-left braces { } & lightbulb */}
          <div className="hidden lg:flex items-center gap-8 absolute left-[5%] bottom-[8%]">
            <span className="font-mono text-4xl font-semibold text-lime/90">
              {"{ }"}
            </span>
            <svg viewBox="0 0 48 60" className="h-14 w-12 text-[#f4b860]" fill="none">
              <circle cx="24" cy="26" r="12" stroke="currentColor" strokeWidth="2.5" />
              <path d="M19 42 H29 M21 47 H27" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M24 6 V10 M8 26 H12 M36 26 H40 M12 13 L15 16 M36 13 L33 16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </div>

          {/* Right Smiley */}
          <svg
            viewBox="0 0 48 48"
            className="hidden lg:block absolute right-[8%] top-[29%] h-10 w-10 text-[#f4b860]"
            fill="none"
          >
            <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="2.5" />
            <circle cx="18" cy="20" r="2" fill="currentColor" />
            <circle cx="30" cy="20" r="2" fill="currentColor" />
            <path d="M16 28 C19 33, 29 33, 32 28" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>

          {/* Right Paper Plane */}
          <motion.svg
            animate={{ x: [0, 5, 0], y: [0, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            viewBox="0 0 64 48"
            className="hidden lg:block absolute right-[12%] top-[44%] h-12 w-16 text-primary/75"
            fill="none"
          >
            <path
              d="M6 24 L56 8 L40 42 L28 28 L6 24 Z M28 28 L56 8"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          </motion.svg>

          {/* Right Cursor & Heart & Lightning */}
          <svg
            viewBox="0 0 36 44"
            className="hidden lg:block absolute right-[17%] bottom-[28%] h-9 w-8 text-primary/75"
            fill="none"
          >
            <path
              d="M6 4 L30 22 L18 24 L24 38 L18 40 L12 26 L6 32 Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </svg>

          <svg
            viewBox="0 0 48 44"
            className="hidden lg:block absolute right-[6%] bottom-[26%] h-10 w-10 text-[#ff9eb5]"
            fill="none"
          >
            <path
              d="M24 38 C24 38 6 26 6 15 C6 9.5 10.5 6 15.5 6 C19 6 22 8 24 11 C26 8 29 6 32.5 6 C37.5 6 42 9.5 42 15 C42 26 24 38 24 38 Z"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
          </svg>

          <svg
            viewBox="0 0 36 56"
            className="hidden lg:block absolute right-[12%] bottom-[8%] h-14 w-9 text-[#f4b860]"
            fill="none"
          >
            <path
              d="M20 4 L6 30 H18 L14 52 L30 24 H18 L20 4 Z"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </svg>

          {/* Bottom Partial Radial Dial Wheel Arc */}
          <div className="pointer-events-none absolute -bottom-32 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full border border-lime/20 bg-lime/[0.04]" />
          <div className="pointer-events-none absolute -bottom-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full border border-dashed border-white/15" />
        </div>

        {/* Top Expressive Headline */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
          className="relative z-10 mx-auto mt-4 flex max-w-4xl flex-col items-center text-center sm:mt-6"
        >
          {/* Mobile status badge matching reference mobile hero */}
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-surface/90 px-3.5 py-1.5 font-mono text-[11px] text-primary md:hidden">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            <span>Open to roles &amp; intl freelance</span>
          </span>

          <h1 className="font-sans text-[clamp(30px,5.2vw,72px)] font-light leading-[1.03] tracking-[-0.03em] text-primary">
            Crafting systems where{" "}
            <span className="block">
              <em className="font-serif italic font-normal text-primary">
                intelligence meets
              </em>{" "}
              software.
            </span>
          </h1>
        </motion.div>

        {/* Centerpiece Floating macOS Browser Card */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12, ease: EASE_EDITORIAL }}
          className="relative z-10 my-7 w-full max-w-[540px] rounded-2xl border border-black/10 bg-[#f7f7f5] text-[#16161a] shadow-[0_28px_80px_rgba(0,0,0,0.55)]"
        >
          {/* Browser Chrome Top Bar (Desktop/Tablet) */}
          <div className="hidden items-center justify-between border-b border-black/[0.07] px-4 py-3 sm:flex">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
            </div>

            <div className="inline-flex items-center gap-2 rounded-full bg-black/[0.05] px-3 py-1 font-mono text-[11px] text-[#3a3a40]">
              <span className="h-1.5 w-1.5 rounded-full bg-lime border border-black/20" />
              <span>{profile.domain}</span>
            </div>

            <div className="inline-flex items-center gap-1 font-mono text-[11px] text-[#6b6b73]">
              <MapPin className="h-3 w-3" />
              <span>Mumbai</span>
            </div>
          </div>

          {/* Browser Card Identity Body */}
          <div className="p-5 sm:p-6">
            <div className="flex items-center gap-4">
              {/* Suyash's Real Portrait */}
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-black/15 bg-[#16161a] shadow-sm">
                <img
                  src={profile.portrait}
                  alt={profile.name}
                  width={64}
                  height={64}
                  className="h-full w-full object-cover object-top"
                />
                <span className="absolute bottom-1 right-1 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-[#f7f7f5]" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <h2 className="font-sans text-lg font-semibold tracking-tight text-[#16161a] sm:text-xl">
                      {profile.name}
                    </h2>
                    <span className="h-2 w-2 rounded-full bg-lime border border-black/20" />
                  </div>
                  <span className="font-mono text-[10px] text-[#6b6b73] sm:hidden">
                    B.Tech IT
                  </span>
                </div>
                <p className="mt-0.5 font-sans text-xs sm:text-[13px] text-[#4b4b53] leading-snug">
                  {profile.roleCompact}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2 border-t border-black/[0.06] pt-4">
              <span className="rounded-lg bg-black/[0.05] px-2.5 py-1 font-mono text-[11px] text-[#2c2c32]">
                {profile.degree} · {profile.graduationYear}
              </span>
              <span className="rounded-lg bg-black/[0.05] px-2.5 py-1 font-mono text-[11px] text-[#2c2c32]">
                {profile.cgpa}
              </span>
              <span className="rounded-lg bg-black/[0.05] px-2.5 py-1 font-mono text-[11px] text-[#2c2c32]">
                Intl Freelancer
              </span>
              <span className="rounded-lg bg-black/[0.05] px-2.5 py-1 font-mono text-[11px] text-[#2c2c32]">
                SIH Team Lead
              </span>
            </div>
          </div>
        </motion.div>

        {/* Bottom Primary CTA + Rotating Lime Scroll Badge */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: EASE_EDITORIAL }}
          className="relative z-10 flex flex-col items-center gap-5"
        >
          <Link
            href="/work"
            className="lime-cta shadow-[0_10px_30px_rgba(214,255,61,0.28)]"
          >
            <span>See my work</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          <a
            href="#intro"
            onClick={handleScrollToIntro}
            aria-label="Scroll to introduction"
            className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-lime text-ink shadow-[0_8px_24px_rgba(214,255,61,0.28)] transition-transform duration-300 hover:scale-105"
          >
            <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
