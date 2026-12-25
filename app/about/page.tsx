import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  Github,
  Globe2,
  GraduationCap,
  Linkedin,
  MapPin,
} from "lucide-react";
import {
  DoodleCoffeeTerminal,
  DoodleCurvedArrow,
  DoodleSpark,
} from "@/components/Doodles";
import {
  beyondTerminal,
  experiences,
  profile,
  skillGroups,
} from "@/lib/data";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: `About — ${profile.name}`,
  description: `${profile.name} · ${profile.degree} at ${profile.college}.`,
};

export default function AboutPage() {
  const currentIntern = experiences[0];
  const intlFreelance = experiences[1];
  const pastIntern = experiences[2];

  return (
    <div className="bg-grid-matrix min-h-screen pt-28 pb-24 md:pt-36">
      <div className="mx-auto max-w-editorial px-4 sm:px-6">
        {/* Editorial Zine Banner (matching reference /about header) */}
        <Reveal className="border-b border-white/[0.08] pb-12">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] pb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-tomato" />
              <span>FULL-STACK / AI &amp; ML / DATA ANALYTICS / PRODUCT DESIGN</span>
            </span>
            <span>PORTFOLIO ZINE / VOL. 2026</span>
          </div>

          <div className="mt-7">
            <span className="editorial-pill mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              <span>B.TECH IT · VPPCOE &apos;29 · INTL FREELANCER</span>
            </span>

            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <h1 className="font-display text-6xl uppercase leading-[0.88] tracking-tight text-primary sm:text-8xl">
                  ABOUT
                  <span className="ml-1 inline-block h-4 w-4 bg-tomato align-baseline sm:h-6 sm:w-6" />
                </h1>

                <p className="mt-5 max-w-2xl font-serif text-xl leading-snug text-primary sm:text-3xl">
                  Engineering where{" "}
                  <span className="inline-block rounded-md bg-lime px-2 py-0.5 font-serif italic text-ink">
                    AI &amp; software
                  </span>{" "}
                  meet resilient backends and tactile interfaces.
                </p>
              </div>

              <div className="text-left lg:text-right">
                <p className="font-handwriting text-3xl text-tomato">
                  ↗ {profile.name.toLowerCase()}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  {profile.collegeShort} · B.TECH IT &apos;29
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Current Internship Highlight Card */}
        <Reveal className="mt-12">
          <div className="rounded-[28px] border-2 border-lime bg-[#f2f1f7] p-6 text-[#16161a] sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#16161a] px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-primary">
                <Briefcase className="h-3.5 w-3.5 text-lime" />
                <span>{currentIntern.badge}</span>
              </span>
              <span className="rounded-full bg-lime px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#16161a]">
                {currentIntern.period} · {currentIntern.location}
              </span>
            </div>

            <h2 className="mt-6 font-display text-3xl uppercase tracking-tight sm:text-5xl">
              {currentIntern.title}
            </h2>
            <p className="mt-1 font-serif text-xl italic text-[#2c2c34] sm:text-2xl">
              {currentIntern.role}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {currentIntern.highlights.map((h, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-black/[0.06] bg-white p-4 font-mono text-xs leading-relaxed text-[#2c2c34]"
                >
                  {h}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* 01 // THE ESSENCE — Polaroid + Status Card + Bio */}
        <section className="mt-20 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Column: Tilted Polaroid + Dark Status Card beneath */}
          <Reveal className="relative flex flex-col items-center lg:col-span-5">
            <DoodleSpark className="absolute -left-2 top-6 hidden h-8 w-8 text-lime sm:block" />

            <div className="relative w-full max-w-[320px] -rotate-2 rounded-md bg-[#f5f4f0] p-4 pb-6 text-[#16161a] shadow-[0_24px_60px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:rotate-0">
              {/* Masking Tape */}
              <div
                aria-hidden="true"
                className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-1 bg-[#dfd8c7]/90 shadow-sm"
              />
              <span className="absolute -top-2 right-3 z-10 rounded bg-tomato px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
                PORTRAIT &apos;26
              </span>

              {/* Suyash's Actual Portrait */}
              <div className="relative aspect-square w-full overflow-hidden rounded-sm bg-[#c99b2c]">
                <img
                  src={profile.portrait}
                  alt={`Portrait of ${profile.name}`}
                  width={800}
                  height={800}
                  className="h-full w-full object-cover object-top"
                />
                <span className="absolute bottom-2 right-2 rounded bg-black/75 px-2 py-0.5 font-mono text-[9px] tracking-widest text-white">
                  INSTANT FILM · 2026
                </span>
              </div>

              <div className="mt-4">
                <p className="font-handwriting text-2xl font-semibold">
                  {profile.name}
                </p>
                <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-[#555]">
                  <span>MUMBAI // 19.08° N</span>
                  <span className="text-tomato font-semibold">
                    B.TECH IT &apos;29
                  </span>
                </div>
              </div>
            </div>

            {/* Dark Status Card directly under Polaroid (matches reference steps/229) */}
            <div className="mt-6 w-full max-w-[320px] rounded-2xl border border-white/10 bg-surface p-4">
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="inline-flex items-center gap-1.5 text-lime">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  ONLINE // IST
                </span>
                <span className="text-muted">2026</span>
              </div>
              <p className="mt-2.5 flex items-center gap-1.5 font-sans text-xs font-medium text-primary">
                <MapPin className="h-3.5 w-3.5 text-tomato" />
                <span>{profile.location}</span>
              </p>
              <p className="mt-1 font-mono text-[11px] leading-relaxed text-muted">
                {profile.degree} @ {profile.college}
              </p>
            </div>

            <div className="mt-3 hidden items-center gap-1 lg:flex">
              <DoodleCurvedArrow className="h-10 w-14 -rotate-12 text-lime/80" />
              <span className="font-handwriting text-2xl text-muted">
                that&apos;s me!
              </span>
            </div>
          </Reveal>

          {/* Right Column: Editorial Bio */}
          <Reveal delay={0.08} className="lg:col-span-7 lg:pt-4">
            <p className="font-mono text-xs text-tomato">01 // THE ESSENCE</p>
            <h2 className="mt-2 font-display text-5xl uppercase tracking-tight text-primary sm:text-6xl">
              HELLO
              <span className="ml-1 inline-block h-3.5 w-3.5 bg-tomato align-baseline" />
            </h2>

            <p className="mt-6 font-serif text-2xl leading-snug text-primary sm:text-3xl">
              I&apos;m {profile.name}, a {profile.degree} undergraduate at{" "}
              <span className="italic text-lime">{profile.college}</span>,
              graduating in {profile.graduationYear}.
            </p>

            <p className="mt-5 font-sans text-base leading-relaxed text-muted">
              I build across full-stack web engineering, applied AI &amp; machine
              learning, data science &amp; analytics, and UI/UX product design.
              Beyond coursework and leading Smart India Hackathon teams, I have
              also collaborated independently as a freelancer with international
              clients outside India on digital and technology builds — turning
              ambiguous requirements into clean, reliable software.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="lime-cta"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-surface px-5 py-3 font-mono text-xs text-primary transition-colors hover:border-lime hover:text-lime"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>
        </section>

        {/* 02 // EXPERIENCE & ACADEMIC FOUNDATIONS */}
        <section id="experience" className="mt-24">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-tomato">
                02 // EXPERIENCE &amp; FOUNDATIONS
              </p>
              <h2 className="mt-2 font-display text-4xl uppercase tracking-tight text-primary sm:text-5xl">
                BACKGROUND{" "}
                <span className="font-serif italic font-normal lowercase text-primary">
                  &amp; education
                </span>
              </h2>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              VERIFIED RECORD
            </span>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Experience Card */}
            <Reveal className="relative rounded-3xl border border-white/10 bg-surface p-7 sm:p-8">
              <div
                aria-hidden="true"
                className="absolute -top-2.5 left-8 h-5 w-16 -rotate-2 bg-tomato/85"
              />
              <div className="flex items-center gap-2 font-mono text-xs text-tomato">
                <Briefcase className="h-3.5 w-3.5" />
                <span>EXPERIENCE</span>
              </div>

              <div className="mt-6 space-y-6 divide-y divide-white/10">
                {/* 1. Current DS & AI Internship */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-sans text-xl font-medium text-primary">
                      {currentIntern.role}
                    </h3>
                    <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[11px] text-lime">
                      Current
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {currentIntern.period} · {currentIntern.location}
                  </p>
                </div>

                {/* 2. International Freelancing */}
                <div className="pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-sans text-xl font-medium text-primary">
                      Independent Freelancer —{" "}
                      <span className="font-serif italic font-normal text-lime">
                        {intlFreelance.role}
                      </span>
                    </h3>
                    <span className="inline-flex items-center gap-1 rounded-full bg-lime/15 px-2.5 py-0.5 font-mono text-[11px] text-lime">
                      <Globe2 className="h-3 w-3" />
                      <span>International</span>
                    </span>
                  </div>
                  <ul className="mt-3 space-y-2 font-mono text-xs text-muted">
                    <li>✦ {intlFreelance.highlights[0]}</li>
                    <li>✦ {intlFreelance.highlights[1]}</li>
                  </ul>
                </div>

                {/* 3. QSkill Project-Based Intern */}
                <div className="pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-sans text-xl font-medium text-primary">
                      {pastIntern.role} at {pastIntern.title}
                    </h3>
                    <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[11px] text-muted">
                      {pastIntern.period}
                    </span>
                  </div>
                  <ul className="mt-3 space-y-2 font-mono text-xs text-muted">
                    {pastIntern.highlights.map((h, i) => (
                      <li key={i}>• {h}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            {/* Academic Card */}
            <Reveal
              delay={0.06}
              className="relative rounded-3xl border border-white/10 bg-surface p-7 sm:p-8"
            >
              <div
                aria-hidden="true"
                className="absolute -top-2.5 right-8 h-5 w-16 rotate-2 bg-lime/85"
              />
              <div className="flex items-center gap-2 font-mono text-xs text-lime">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>ACADEMIC FOUNDATIONS</span>
              </div>

              <div className="mt-6 space-y-6">
                <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-6">
                  <div>
                    <h3 className="font-sans text-xl font-medium text-primary">
                      {profile.degree}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-muted">
                      {profile.college}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-muted/80">
                      Expected Graduation: {profile.graduationYear}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-lime px-3 py-1 font-mono text-xs font-bold text-ink">
                    {profile.cgpa}
                  </span>
                </div>

                <div>
                  <h3 className="font-sans text-lg font-medium text-primary">
                    Smart India Hackathon (SIH)
                  </h3>
                  <p className="mt-1 font-mono text-xs leading-relaxed text-muted">
                    Team Leadership — coordinating multidisciplinary
                    problem-solving, architecture planning, and prototype
                    delivery.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 03 // TECHNICAL TOOLCHAIN */}
        <section className="mt-24">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-tomato">
                03 // TECHNICAL TOOLCHAIN
              </p>
              <h2 className="mt-2 font-display text-4xl uppercase tracking-tight text-primary sm:text-5xl">
                SKILLS{" "}
                <span className="font-serif italic font-normal lowercase text-primary">
                  &amp; capabilities
                </span>
              </h2>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              MODULAR STACK
            </span>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group, idx) => (
              <Reveal
                key={group.title}
                delay={idx * 0.05}
                className="relative rounded-3xl border border-white/10 bg-surface p-6"
              >
                <div
                  aria-hidden="true"
                  className="absolute -top-2 left-6 h-4 w-12 -rotate-2 bg-lime"
                />
                <p
                  style={{ color: group.accent }}
                  className="font-mono text-xs font-semibold tracking-wider"
                >
                  {group.title}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-[#16161a] px-3 py-2.5"
                    >
                      <span
                        style={{ backgroundColor: group.accent }}
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-[10px] font-bold text-ink"
                      >
                        {item.code}
                      </span>
                      <span className="font-mono text-xs text-primary">
                        {item.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 04 // BEYOND THE TERMINAL */}
        <section className="mt-24">
          <Reveal className="flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-muted">
                04 // BEYOND THE TERMINAL
              </p>
              <h2 className="mt-2 font-sans text-3xl font-light tracking-tight text-primary sm:text-4xl">
                Leadership &amp;{" "}
                <em className="font-serif italic font-normal">interests</em>
              </h2>
            </div>
            <DoodleCoffeeTerminal className="hidden h-16 w-20 text-[#f4b860]/85 sm:block" />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {beyondTerminal.map((card, i) => (
              <Reveal key={card.title} delay={i * 0.05}>
                <div
                  className={`relative h-full rounded-md bg-[#f5f4f0] p-4 pb-6 text-[#16161a] shadow-xl transition-transform duration-300 hover:rotate-0 ${card.rotate}`}
                >
                  <div
                    aria-hidden="true"
                    className="absolute -top-2.5 left-1/2 h-5 w-14 -translate-x-1/2 bg-[#dfd8c7]"
                  />
                  <div
                    className={`flex h-28 flex-col justify-between rounded-sm bg-gradient-to-br ${card.gradient} bg-[#1e1e24] p-3 text-primary`}
                  >
                    <span className="font-mono text-[10px] uppercase tracking-widest text-lime">
                      {card.tag}
                    </span>
                    <span className="font-mono text-[11px] text-primary/80">
                      {card.meta}
                    </span>
                  </div>

                  <h3 className="mt-4 font-handwriting text-2xl font-bold leading-tight">
                    {card.title}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] leading-relaxed text-[#444]">
                    {card.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Closing Action Row */}
        <Reveal className="mt-24 border-t border-white/[0.08] pt-16 text-center">
          <span className="editorial-pill mb-5">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            <span>{profile.availability}</span>
          </span>
          <h2 className="font-display text-4xl uppercase tracking-tight text-primary sm:text-6xl">
            LET&apos;S MAKE{" "}
            <em className="font-serif italic font-normal text-primary">
              SOMETHING.
            </em>
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/contact" className="lime-cta">
              <span>Start a conversation</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-surface px-5 py-3 font-mono text-xs text-primary transition-colors hover:border-lime hover:text-lime"
            >
              <span>Explore work archive</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/craft"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-surface px-5 py-3 font-mono text-xs text-primary transition-colors hover:border-lime hover:text-lime"
            >
              <span>04 craft reel</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
