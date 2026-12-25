"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Check, Copy, Github, Linkedin } from "lucide-react";
import { disciplines, profile } from "@/lib/data";
import { Reveal, useLenis } from "./MotionPrimitives";

function LiveKolkataClock() {
  const [time, setTime] = useState<string>("--:--:--");

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-US", {
        timeZone: profile.timezone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(new Date());

    setTime(format());
    const id = setInterval(() => setTime(format()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="rounded-2xl border border-white/10 bg-[#16161a] p-4">
      <div className="flex items-center gap-2 font-mono text-sm font-medium text-primary">
        <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
        <span>{time}</span>
      </div>
      <p className="mt-1.5 font-mono text-[11px] text-muted">
        {profile.location} ({profile.coordinates})
      </p>
    </div>
  );
}

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const lenis = useLenis();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer
      id="contact"
      className="relative border-t border-hairline bg-surface text-primary"
    >
      <div className="mx-auto max-w-editorial px-4 pt-16 pb-10 sm:px-6 md:pt-20">
        {/* Top Closing Row */}
        <Reveal>
          <div className="flex flex-col justify-between gap-10 border-b border-white/[0.08] pb-12 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <div className="editorial-pill mb-5">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                <span>MUMBAI · {profile.timezone}</span>
              </div>

              <h2 className="font-display text-4xl uppercase leading-[0.98] tracking-tight sm:text-5xl md:text-6xl">
                Let&apos;s build something{" "}
                <span className="relative inline-block font-serif italic font-normal lowercase text-tomato">
                  remarkable.
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 220 12"
                    className="absolute -bottom-2 left-0 w-full h-2.5 text-lime"
                    fill="none"
                  >
                    <path
                      d="M2 7 C 18 2, 34 11, 50 6 C 66 1, 82 11, 98 6 C 114 1, 130 11, 146 6 C 162 1, 178 11, 194 6 C 204 3, 212 7, 218 6"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h2>

              <p className="mt-6 max-w-md font-mono text-xs leading-relaxed text-muted">
                Open to software engineering, AI/ML, data analytics, product
                design roles &amp; international freelance collaborations.
              </p>
            </div>

            {/* Profile Mini-Card + Actions */}
            <div className="flex flex-col items-start gap-4 lg:items-end">
              <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#16161a] px-4 py-3">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-elevated">
                  <img
                    src={profile.portrait}
                    alt={profile.name}
                    width={44}
                    height={44}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2 font-sans text-sm font-medium text-primary">
                    <span>{profile.name}</span>
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  </div>
                  <p className="font-mono text-[11px] text-muted">
                    B.Tech IT · {profile.collegeShort}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Link href="/contact" className="lime-cta">
                  <span>Start a conversation</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#16161a] px-4 py-3 font-mono text-xs text-primary transition-colors hover:border-lime/60 hover:text-lime"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-lime" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={scrollToTop}
                  aria-label="Back to top"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#16161a] text-muted transition-colors hover:border-white/30 hover:text-primary"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 4-Column Footer Grid */}
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              LOCAL TIME // IST
            </p>
            <LiveKolkataClock />
          </div>

          <div>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              DIRECTORY
            </p>
            <ul className="space-y-2 font-mono text-xs">
              {[
                { label: "01 // Home", href: "/" },
                { label: "02 // My work", href: "/work" },
                { label: "03 // Craft my work", href: "/craft" },
                { label: "04 // About me", href: "/about" },
                { label: "05 // Get in touch", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="editorial-link text-muted transition-colors hover:text-lime"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              DISCIPLINES
            </p>
            <ul className="space-y-2 font-mono text-xs">
              {disciplines.map((d) => (
                <li key={d.id}>
                  <Link
                    href={`/craft#${d.id}`}
                    className="group inline-flex items-center gap-2 text-muted transition-colors hover:text-primary"
                  >
                    <span
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                      style={{ color: d.accentHex }}
                    >
                      →
                    </span>
                    <span className="editorial-link">
                      {d.shortLabel.toLowerCase()}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              SIGNALS
            </p>
            <div className="space-y-2.5 font-mono text-xs text-muted">
              <a
                href={`mailto:${profile.email}`}
                className="editorial-link block break-all text-primary/90 transition-colors hover:text-lime"
              >
                {profile.email}
              </a>
              <p>{profile.location} · Intl Freelance</p>
              <div className="flex items-center gap-2.5 pt-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#16161a] text-primary transition-colors hover:border-lime hover:text-lime"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#16161a] text-primary transition-colors hover:border-lime hover:text-lime"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Giant Watermark */}
        <div className="select-none overflow-hidden py-4 text-center">
          <p className="font-display text-[13vw] uppercase leading-[0.85] tracking-tight text-white/[0.045] sm:text-[11vw] lg:text-[9.5rem]">
            {profile.name}
          </p>
        </div>

        {/* Bottom Legal / Engineering Credit */}
        <div className="mt-4 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-6 font-mono text-[11px] text-muted sm:flex-row">
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            <span>Engineered with Next.js, TypeScript &amp; Framer Motion</span>
          </p>
          <p>
            © {new Date().getFullYear()} {profile.name} · {profile.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
