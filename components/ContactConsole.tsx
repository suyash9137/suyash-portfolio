"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  RotateCcw,
  Send,
  ShieldCheck,
  Shuffle,
} from "lucide-react";
import { profile } from "@/lib/data";
import { EASE_EDITORIAL } from "./MotionPrimitives";
import { DoodleSpark, EnvelopeDoodle, SmileyDoodle } from "./Doodles";

const TOPICS = [
  "Internship / Role",
  "Project Collaboration",
  "Freelance / Build",
  "Just saying hi",
] as const;

interface StickerPos {
  x: number;
  y: number;
  rotate: number;
}

const DEFAULT_STICKER_POS: Record<string, StickerPos> = {
  email: { x: 0, y: 0, rotate: -3 },
  linkedin: { x: 10, y: 6, rotate: 4 },
  github: { x: -6, y: 8, rotate: -4 },
  location: { x: 14, y: -2, rotate: 3 },
  degree: { x: -8, y: 4, rotate: 2 },
  hi: { x: 8, y: -4, rotate: -6 },
  smile: { x: 4, y: 2, rotate: 8 },
};

function LiveContactClock() {
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat("en-US", {
        timeZone: profile.timezone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(new Date());
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="rounded-2xl border border-white/10 bg-[#16161a] p-5">
      <div className="flex items-center justify-between font-mono text-[11px]">
        <span className="text-muted">LOCAL TIME // IST</span>
        <span className="inline-flex items-center gap-1.5 text-emerald-400">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          ONLINE
        </span>
      </div>
      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-mono text-2xl font-medium text-primary sm:text-3xl">
          {time}
        </p>
        <p className="font-mono text-[11px] text-muted">
          {profile.location} · {profile.timezone}
        </p>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3 font-mono text-[11px]">
        <span className="text-muted">response turnaround</span>
        <span className="text-primary">&lt; 24 hours</span>
      </div>
    </div>
  );
}

function StretchWordmark({ word }: { word: string }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <div
      className="select-none py-8"
      onMouseLeave={() => setHoveredIdx(null)}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted">
        <span className="inline-flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-lime" />
          <span>04 // CURSOR &amp; TOUCH INTERACTIVE</span>
        </span>
        <span>hover or tap letters to stretch</span>
      </div>

      <div className="flex w-full items-end justify-between overflow-hidden px-1">
        {word.split("").map((char, idx) => {
          const dist = hoveredIdx === null ? 99 : Math.abs(hoveredIdx - idx);
          const scaleY =
            dist === 0 ? 1.38 : dist === 1 ? 1.18 : dist === 2 ? 1.06 : 1;

          return (
            <motion.span
              key={`${char}-${idx}`}
              onMouseEnter={() => setHoveredIdx(idx)}
              onTouchStart={() => setHoveredIdx(idx)}
              onTouchEnd={() => setHoveredIdx(null)}
              animate={{ scaleY }}
              transition={{ type: "spring", stiffness: 420, damping: 20 }}
              style={{ transformOrigin: "bottom center" }}
              className="inline-block cursor-pointer font-display text-[17vw] uppercase leading-[0.82] tracking-tight text-primary transition-colors hover:text-lime sm:text-[15vw] lg:text-[12.5rem]"
            >
              {char}
            </motion.span>
          );
        })}
      </div>
    </div>
  );
}

export default function ContactConsole() {
  const mountedAt = useRef<number>(Date.now());
  const [copied, setCopied] = useState(false);
  const [positions, setPositions] =
    useState<Record<string, StickerPos>>(DEFAULT_STICKER_POS);
  const [deckKey, setDeckKey] = useState(0);

  // Form state
  const [selectedTopic, setSelectedTopic] = useState<string>(TOPICS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState<string>(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [confirmationSent, setConfirmationSent] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const shuffleStickers = () => {
    const next: Record<string, StickerPos> = {};
    Object.keys(DEFAULT_STICKER_POS).forEach((k) => {
      next[k] = {
        x: Math.round((Math.random() - 0.5) * 32),
        y: Math.round((Math.random() - 0.5) * 18),
        rotate: Math.round((Math.random() - 0.5) * 18),
      };
    });
    setPositions(next);
    setDeckKey((k) => k + 1);
  };

  const resetStickers = () => {
    setPositions(DEFAULT_STICKER_POS);
    setDeckKey((k) => k + 1);
  };

  const handleTopicClick = (topic: string) => {
    setSelectedTopic(topic);
    setSubject(topic);
    setFieldErrors((prev) => ({ ...prev, subject: "" }));
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (name.trim().length < 2) {
      errs.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    if (subject.trim().length < 3) {
      errs.subject = "Please enter a subject (at least 3 characters).";
    }
    if (message.trim().length < 10) {
      errs.message = "Please write at least 10 characters.";
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setErrorCode(null);

    if (!validate()) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          website,
          elapsedMs: Date.now() - mountedAt.current,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        code?: string;
        confirmationSent?: boolean;
      };

      if (!res.ok) {
        setStatus("error");
        setErrorCode(data.code || null);
        setErrorMessage(
          data.error || "Unable to send your message right now. Please try again."
        );
        return;
      }

      setConfirmationSent(Boolean(data.confirmationSent));
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage(
        "Network error while sending your message. Check your connection or email directly."
      );
    }
  };

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    subject || "Hello Suyash"
  )}&body=${encodeURIComponent(
    message
      ? `${message}\n\n— ${name || "Visitor"} (${email || ""})`
      : ""
  )}`;

  return (
    <div className="space-y-16">
      {/* Main 2-Column Interactive Layout */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* LEFT COLUMN: Direct Signals + Sticker Deck */}
        <div className="space-y-6 lg:col-span-5">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="inline-flex items-center gap-2 text-lime">
              <DoodleSpark className="h-3.5 w-3.5 text-lime" />
              <span>DIRECT SIGNALS</span>
            </span>
            <span className="text-muted">VERIFIED INFO</span>
          </div>

          <LiveContactClock />

          {/* Interactive Sticker Deck */}
          <div className="rounded-3xl border border-white/10 bg-surface p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/[0.06]">
              <span className="font-mono text-[11px] text-lime">
                STICKER DECK <span className="text-muted">// PEEL &amp; DRAG</span>
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={shuffleStickers}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#16161a] px-3 py-1 font-mono text-[10px] text-muted transition-colors hover:border-lime hover:text-lime"
                >
                  <Shuffle className="h-3 w-3" />
                  <span>shuffle</span>
                </button>
                <button
                  type="button"
                  onClick={resetStickers}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#16161a] px-3 py-1 font-mono text-[10px] text-muted transition-colors hover:border-white/30 hover:text-primary"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>reset</span>
                </button>
              </div>
            </div>

            <div
              key={deckKey}
              className="relative mt-4 flex min-h-[250px] flex-wrap items-center justify-center gap-3 overflow-hidden rounded-2xl bg-dot-matrix p-5 border border-white/[0.06]"
            >
              {/* Email Copy Sticker */}
              <motion.div
                drag
                dragMomentum={false}
                initial={{
                  x: positions.email.x,
                  y: positions.email.y,
                  rotate: positions.email.rotate,
                }}
                whileHover={{ scale: 1.04, zIndex: 20 }}
                whileDrag={{ scale: 1.08, zIndex: 30 }}
                className="flex cursor-grab items-center gap-2 rounded-full border-2 border-[#16161a] bg-[#f5f4f0] px-3.5 py-2 text-[#16161a] shadow-[3px_3px_0_rgba(0,0,0,0.65)] active:cursor-grabbing"
              >
                <Mail className="h-3.5 w-3.5 shrink-0" />
                <span className="font-mono text-[11px] font-medium">
                  {profile.email}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    copyEmail();
                  }}
                  aria-label="Copy email address"
                  className="rounded-full bg-[#16161a] px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-lime"
                >
                  {copied ? "OK" : "COPY"}
                </button>
              </motion.div>

              {/* LinkedIn Sticker */}
              <motion.a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                drag
                dragMomentum={false}
                initial={{
                  x: positions.linkedin.x,
                  y: positions.linkedin.y,
                  rotate: positions.linkedin.rotate,
                }}
                whileHover={{ scale: 1.05, zIndex: 20 }}
                className="inline-flex cursor-grab items-center gap-1.5 rounded-full border-2 border-[#16161a] bg-lime px-4 py-2 font-mono text-xs font-semibold text-[#16161a] shadow-[3px_3px_0_rgba(0,0,0,0.65)] active:cursor-grabbing"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </motion.a>

              {/* GitHub Sticker */}
              <motion.a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                drag
                dragMomentum={false}
                initial={{
                  x: positions.github.x,
                  y: positions.github.y,
                  rotate: positions.github.rotate,
                }}
                whileHover={{ scale: 1.05, zIndex: 20 }}
                className="inline-flex cursor-grab items-center gap-1.5 rounded-full border-2 border-[#16161a] bg-[#f4b860] px-4 py-2 font-mono text-xs font-semibold text-[#16161a] shadow-[3px_3px_0_rgba(0,0,0,0.65)] active:cursor-grabbing"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </motion.a>

              {/* Location Sticker */}
              <motion.div
                drag
                dragMomentum={false}
                initial={{
                  x: positions.location.x,
                  y: positions.location.y,
                  rotate: positions.location.rotate,
                }}
                whileHover={{ scale: 1.05, zIndex: 20 }}
                className="cursor-grab rounded-full border-2 border-[#16161a] bg-[#7cf0b4] px-4 py-1.5 font-mono text-xs font-semibold text-[#16161a] shadow-[3px_3px_0_rgba(0,0,0,0.65)] active:cursor-grabbing"
              >
                Mumbai · IST
              </motion.div>

              {/* Degree Sticker */}
              <motion.div
                drag
                dragMomentum={false}
                initial={{
                  x: positions.degree.x,
                  y: positions.degree.y,
                  rotate: positions.degree.rotate,
                }}
                whileHover={{ scale: 1.05, zIndex: 20 }}
                className="cursor-grab rounded-full border-2 border-[#16161a] bg-[#ff9eb5] px-4 py-1.5 font-mono text-xs font-semibold text-[#16161a] shadow-[3px_3px_0_rgba(0,0,0,0.65)] active:cursor-grabbing"
              >
                B.Tech IT &apos;29
              </motion.div>

              {/* hi + smiley */}
              <motion.div
                drag
                dragMomentum={false}
                initial={{
                  x: positions.hi.x,
                  y: positions.hi.y,
                  rotate: positions.hi.rotate,
                }}
                whileHover={{ scale: 1.08, zIndex: 20 }}
                className="cursor-grab rounded-full border-2 border-[#16161a] bg-white px-3 py-1.5 font-handwriting text-lg font-bold text-[#16161a] shadow-[3px_3px_0_rgba(0,0,0,0.65)] active:cursor-grabbing"
              >
                hi ✦
              </motion.div>

              <motion.div
                drag
                dragMomentum={false}
                initial={{
                  x: positions.smile.x,
                  y: positions.smile.y,
                  rotate: positions.smile.rotate,
                }}
                whileHover={{ scale: 1.1, zIndex: 20 }}
                className="cursor-grab rounded-full border-2 border-[#16161a] bg-lime p-1.5 shadow-[3px_3px_0_rgba(0,0,0,0.65)] active:cursor-grabbing"
              >
                <SmileyDoodle className="h-7 w-7 text-[#16161a]" />
              </motion.div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted">
              <span>Direct inbox: {profile.email}</span>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-1 text-lime hover:underline"
              >
                {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                <span>{copied ? "Copied!" : "Copy"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Dispatch Console Contact Form */}
        <div className="lg:col-span-7">
          <div className="relative rounded-3xl border border-white/10 bg-surface p-6 sm:p-8">
            <EnvelopeDoodle className="pointer-events-none absolute -top-6 -right-4 hidden h-14 w-16 rotate-12 text-lime sm:block" />

            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-5">
              <div className="flex items-center gap-2.5 font-mono text-xs">
                <span className="h-2 w-2 rounded-full bg-lime" />
                <span className="font-semibold text-primary">
                  DISPATCH CONSOLE
                </span>
                <span className="rounded bg-white/5 px-2 py-0.5 text-[10px] text-muted">
                  DIRECT INBOX ROUTE
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Protected &amp; validated</span>
              </span>
            </div>

            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                  className="py-12 text-center"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-lime/15 text-lime">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h2 className="mt-5 font-sans text-2xl font-medium text-primary">
                    Message delivered!
                  </h2>
                  <p className="mx-auto mt-2 max-w-md font-mono text-xs leading-relaxed text-muted">
                    Thanks, {name}. Your message regarding{" "}
                    <span className="text-primary">&ldquo;{subject}&rdquo;</span>{" "}
                    has been sent to {profile.email}.
                    {confirmationSent
                      ? " A confirmation copy has also been sent to your inbox."
                      : ""}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                    className="lime-cta mt-7"
                  >
                    <span>Send another message</span>
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-6 space-y-6"
                >
                  {/* Honeypot field — hidden from humans */}
                  <div aria-hidden="true" className="sr-only">
                    <label htmlFor="contact-website">Leave this blank</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  {/* 01 Topic Chips */}
                  <div>
                    <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                      01 // TOPIC CHIPS
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {TOPICS.map((topic) => {
                        const active = selectedTopic === topic;
                        return (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => handleTopicClick(topic)}
                            className={`rounded-full border px-4 py-1.5 font-mono text-xs transition-colors ${
                              active
                                ? "border-lime bg-lime font-semibold text-ink"
                                : "border-white/10 bg-[#16161a] text-muted hover:border-white/25 hover:text-primary"
                            }`}
                          >
                            {topic}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 02 Name & 03 Email */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
                      >
                        02 // YOUR NAME *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="e.g. Rohan Mehta"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (fieldErrors.name) {
                            setFieldErrors((p) => ({ ...p, name: "" }));
                          }
                        }}
                        className={`w-full rounded-xl border bg-[#16161a] px-4 py-3 font-mono text-sm text-primary placeholder:text-muted/45 focus:outline-none focus:ring-1 ${
                          fieldErrors.name
                            ? "border-tomato focus:ring-tomato"
                            : "border-white/10 focus:border-lime focus:ring-lime"
                        }`}
                      />
                      {fieldErrors.name && (
                        <p className="mt-1.5 font-mono text-[11px] text-tomato">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
                      >
                        03 // YOUR EMAIL *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@domain.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (fieldErrors.email) {
                            setFieldErrors((p) => ({ ...p, email: "" }));
                          }
                        }}
                        className={`w-full rounded-xl border bg-[#16161a] px-4 py-3 font-mono text-sm text-primary placeholder:text-muted/45 focus:outline-none focus:ring-1 ${
                          fieldErrors.email
                            ? "border-tomato focus:ring-tomato"
                            : "border-white/10 focus:border-lime focus:ring-lime"
                        }`}
                      />
                      {fieldErrors.email && (
                        <p className="mt-1.5 font-mono text-[11px] text-tomato">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* 04 Subject */}
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
                    >
                      04 // SUBJECT *
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      placeholder="What are we building or discussing?"
                      value={subject}
                      onChange={(e) => {
                        setSubject(e.target.value);
                        if (fieldErrors.subject) {
                          setFieldErrors((p) => ({ ...p, subject: "" }));
                        }
                      }}
                      className={`w-full rounded-xl border bg-[#16161a] px-4 py-3 font-mono text-sm text-primary placeholder:text-muted/45 focus:outline-none focus:ring-1 ${
                        fieldErrors.subject
                          ? "border-tomato focus:ring-tomato"
                          : "border-white/10 focus:border-lime focus:ring-lime"
                      }`}
                    />
                    {fieldErrors.subject && (
                      <p className="mt-1.5 font-mono text-[11px] text-tomato">
                        {fieldErrors.subject}
                      </p>
                    )}
                  </div>

                  {/* 05 Message */}
                  <div>
                    <div className="mb-2 flex items-center justify-between font-mono text-[11px]">
                      <label
                        htmlFor="contact-message"
                        className="uppercase tracking-[0.14em] text-muted"
                      >
                        05 // MESSAGE *
                      </label>
                      <span
                        className={
                          message.trim().length >= 10
                            ? "text-emerald-400"
                            : "text-muted"
                        }
                      >
                        {message.length} chars (min 10)
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      placeholder="Tell me about the project, engineering role, timeline, or idea..."
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (fieldErrors.message) {
                          setFieldErrors((p) => ({ ...p, message: "" }));
                        }
                      }}
                      className={`w-full resize-y rounded-xl border bg-[#16161a] px-4 py-3 font-mono text-sm text-primary placeholder:text-muted/45 focus:outline-none focus:ring-1 ${
                        fieldErrors.message
                          ? "border-tomato focus:ring-tomato"
                          : "border-white/10 focus:border-lime focus:ring-lime"
                      }`}
                    />
                    {fieldErrors.message && (
                      <p className="mt-1.5 font-mono text-[11px] text-tomato">
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  {/* Server Error Alert */}
                  {status === "error" && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-2xl border border-tomato/40 bg-tomato/10 p-4 font-mono text-xs text-primary"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-tomato" />
                      <div className="space-y-1.5">
                        <p>{errorMessage}</p>
                        {errorCode === "EMAIL_NOT_CONFIGURED" && (
                          <p className="text-[11px] text-muted">
                            You can still reach me immediately using the{" "}
                            <a
                              href={mailtoHref}
                              className="text-lime underline"
                            >
                              direct mail link
                            </a>{" "}
                            below.
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Footer Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-lime"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span className="underline underline-offset-4">
                        Or open directly in mail app
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>

                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-mono text-xs font-semibold text-ink transition-all hover:bg-lime disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Query</span>
                          <Send className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Wordmark */}
      <div className="border-t border-white/[0.08] pt-6">
        <StretchWordmark word="CONTACT" />
      </div>
    </div>
  );
}
