import React from "react";
import Link from "next/link";
import { ArrowUpRight, Briefcase, Globe2 } from "lucide-react";
import HomeHero from "@/components/HomeHero";
import {
  HomeClosingCta,
  StickyIntroSection,
} from "@/components/HomeSections";
import { Reveal } from "@/components/MotionPrimitives";
import { atAGlance, disciplines, experiences } from "@/lib/data";

export default function HomePage() {
  const currentInternship = experiences[0];
  const intlFreelance = experiences[1];

  return (
    <div className="bg-dot-matrix">
      {/* B. Hero with Notched Top Frame */}
      <HomeHero />

      {/* C. Sticky Scroll-Reveal Introduction */}
      <StickyIntroSection />

      {/* D. Experience — Current Internship + International Freelance */}
      <section className="mx-auto max-w-editorial px-4 pb-12 sm:px-6 md:pb-16">
        <Reveal>
          <div className="rounded-[28px] border-2 border-lime bg-[#f2f1f7] p-6 text-[#16161a] sm:p-10 md:p-12">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#16161a] px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-primary">
                <Briefcase className="h-3.5 w-3.5 text-lime" />
                <span>{currentInternship.badge}</span>
              </span>

              <span className="rounded-full bg-lime px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#16161a]">
                {currentInternship.period} · {currentInternship.location}
              </span>
            </div>

            <h2 className="mt-7 font-display text-4xl uppercase leading-[0.95] tracking-tight sm:text-6xl">
              {currentInternship.title}
            </h2>
            <p className="mt-2 font-serif text-2xl italic text-[#2a2a32] sm:text-3xl">
              {currentInternship.role}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {currentInternship.highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-black/[0.06] bg-white p-5 font-mono text-xs leading-relaxed text-[#2c2c34]"
                >
                  <span className="mb-2 block text-[10px] uppercase tracking-widest text-[#6b6b73]">
                    0{idx + 1} // Focus
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* International Freelancing Highlight */}
        <Reveal delay={0.06} className="mt-6">
          <div className="rounded-[28px] border border-white/12 bg-surface p-6 text-primary sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-lime/40 bg-[#16161a] px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-lime">
                <Globe2 className="h-3.5 w-3.5" />
                <span>{intlFreelance.badge}</span>
              </span>

              <span className="rounded-full border border-white/10 bg-[#16161a] px-3.5 py-1.5 font-mono text-[11px] text-muted">
                {intlFreelance.location}
              </span>
            </div>

            <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <h3 className="font-display text-3xl uppercase leading-[0.95] tracking-tight sm:text-5xl">
                  {intlFreelance.title}
                </h3>
                <p className="mt-2 font-serif text-xl italic text-lime sm:text-2xl">
                  {intlFreelance.role}
                </p>
                <p className="mt-3 max-w-2xl font-mono text-xs leading-relaxed text-muted">
                  {intlFreelance.highlights[0]}
                </p>
              </div>

              <Link
                href="/about#experience"
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-white/15 bg-[#16161a] px-4 py-2.5 font-mono text-xs text-primary transition-colors hover:border-lime hover:text-lime lg:self-auto"
              >
                <span>View full background</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* E. At A Glance */}
      <section className="mx-auto max-w-editorial px-4 pb-24 sm:px-6 md:pb-32">
        <Reveal>
          <div className="rounded-[28px] border border-black/10 bg-[#f2f1f7] p-6 text-[#16161a] sm:p-10 md:p-12">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.08] pb-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#16161a] px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                <span>AT A GLANCE</span>
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6b6b73]">
                VERIFIED FACTS
              </span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {atAGlance.map((stat) => (
                <div
                  key={stat.title}
                  className="flex flex-col justify-between rounded-2xl border border-black/[0.06] bg-white p-6"
                >
                  <div>
                    <p className="font-display text-3xl uppercase tracking-tight text-[#16161a] sm:text-4xl">
                      {stat.value}
                    </p>
                    <p className="mt-2 font-sans text-sm font-medium text-[#16161a]">
                      {stat.title}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-black/[0.06] pt-4">
                    <p className="font-mono text-[11px] text-[#5c5c64]">
                      {stat.subtitle}
                    </p>
                    <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-[#76767e]">
                      {stat.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* F. What I Do — Four Disciplines */}
      <section className="mx-auto max-w-editorial px-4 pb-24 sm:px-6 md:pb-32">
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-sans text-4xl font-light tracking-tight text-primary sm:text-5xl">
                What I <em className="font-serif italic font-normal">do</em>
              </h2>
              <p className="mt-2 font-mono text-xs text-muted">
                Four ways I build.
              </p>
            </div>
            <Link
              href="/craft"
              className="editorial-link inline-flex items-center gap-1.5 whitespace-nowrap font-mono text-xs text-lime"
            >
              <span>Explore craft filmstrip</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {disciplines.map((d, idx) => (
            <Reveal key={d.id} delay={idx * 0.06}>
              <Link
                href={`/craft#${d.id}`}
                data-cursor="OPEN ↗"
                style={{ backgroundColor: d.bgHex }}
                className="group relative flex min-h-[420px] sm:min-h-[54svh] flex-col justify-between overflow-hidden rounded-[28px] sm:rounded-[36px] border border-white/10 p-6 sm:p-9 transition-all duration-300 hover:-translate-y-2.5 hover:border-white/25"
              >
                {/* Subtle interior grid overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.06]"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
                    backgroundSize: "36px 36px",
                  }}
                />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-primary/90">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: d.accentHex }}
                    />
                    <span>{d.shortLabel}</span>
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-primary transition-all duration-300 group-hover:rotate-45 group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                {/* Custom Mini Diagram per Discipline */}
                <div className="relative z-10 my-8 flex items-center justify-center">
                  {d.id === "full-stack" && (
                    <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-black/25 px-4 py-3 font-mono text-[11px] text-primary/90">
                      <span className="rounded border border-white/15 px-2.5 py-1">
                        Browser
                      </span>
                      <span className="text-lime">···</span>
                      <span className="rounded border border-lime/40 px-2.5 py-1 text-lime">
                        API
                      </span>
                      <span className="text-lime">···</span>
                      <span className="rounded border border-white/15 px-2.5 py-1">
                        Database
                      </span>
                    </div>
                  )}
                  {d.id === "ai-ml" && (
                    <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-pink-300/30">
                      <div className="h-6 w-6 rounded-full bg-[#ff9eb5] shadow-[0_0_28px_#ff9eb5]" />
                      <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#ff9eb5]" />
                      <span className="absolute bottom-2 right-1 h-2 w-2 rounded-full bg-[#ff9eb5]/80" />
                      <span className="absolute bottom-2 left-1 h-2 w-2 rounded-full bg-[#ff9eb5]/80" />
                    </div>
                  )}
                  {d.id === "data-science" && (
                    <div className="flex items-end gap-2.5 rounded-xl border border-cyan-300/20 bg-black/25 px-6 py-4">
                      {[24, 38, 28, 48, 36, 56].map((h, i) => (
                        <span
                          key={i}
                          style={{ height: `${h}px` }}
                          className="w-3 rounded-t border border-[#5ce1e6]/60 bg-[#5ce1e6]/25 transition-all duration-300 group-hover:bg-[#5ce1e6]/45"
                        />
                      ))}
                    </div>
                  )}
                  {d.id === "design" && (
                    <div className="relative -rotate-2 rounded-xl bg-[#efe6d8] px-5 py-3.5 text-[#16161a] shadow-lg transition-transform duration-300 group-hover:rotate-0">
                      <span className="absolute -top-2.5 left-3 rounded bg-[#dfd8c7] px-2 py-0.5 font-mono text-[9px] tracking-widest">
                        SYSTEM
                      </span>
                      <div className="flex items-baseline justify-between gap-8">
                        <span className="font-serif text-2xl italic">Aa</span>
                        <span className="font-mono text-[10px] text-[#555]">
                          SPECIMEN
                        </span>
                      </div>
                      <div className="mt-2.5 flex items-center gap-1.5">
                        {["#16161a", "#142a1d", "#2e0f1d", "#24150b", "#d6ff3d"].map(
                          (c) => (
                            <span
                              key={c}
                              style={{ backgroundColor: c }}
                              className="h-3.5 w-3.5 rounded-full border border-black/15"
                            />
                          )
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="relative z-10">
                  <h3 className="font-display text-3xl uppercase tracking-tight text-primary sm:text-4xl">
                    {d.label}
                  </h3>
                  <p className="mt-2 font-mono text-xs text-primary/75">
                    {d.summary}
                  </p>
                  <div className="mt-4 border-t border-white/10 pt-3 font-mono text-[11px] text-primary/60">
                    {d.tools.slice(0, 4).join(" / ")}
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* G. Closing Contact CTA (matches reference min-h-[75svh] bg-[#0e1016]) */}
      <HomeClosingCta />
    </div>
  );
}
