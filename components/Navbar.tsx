"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "@/lib/data";
import { EASE_EDITORIAL } from "./MotionPrimitives";

const navItems = [
  { label: "Work", href: "/work" },
  { label: "Craft", href: "/craft" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isCraft = pathname === "/craft";
  const [open, setOpen] = useState(false);

  // On Home (/), the floating pill starts hidden inside the notched hero, stays hidden while scrolling down,
  // and reveals cleanly on scroll-up past the hero (matching the reference's exact behavior).
  const [visibleOnHome, setVisibleOnHome] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    if (!isHome) {
      setVisibleOnHome(true);
      return;
    }

    const onScroll = () => {
      const y = window.scrollY;
      const pastHero = y > 620;
      const scrollingUp = y < lastScrollY.current - 4;
      const scrollingDown = y > lastScrollY.current + 4;

      if (!pastHero) {
        setVisibleOnHome(false);
      } else if (scrollingUp) {
        setVisibleOnHome(true);
      } else if (scrollingDown) {
        setVisibleOnHome(false);
      }
      lastScrollY.current = y;
    };

    lastScrollY.current = window.scrollY;
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const showFloatingBar = !isHome || visibleOnHome || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 md:pt-5 pointer-events-none transition-all duration-300 ${
        showFloatingBar
          ? "translate-y-0 opacity-100"
          : "-translate-y-24 opacity-0"
      }`}
    >
      <div className="mx-auto flex max-w-[940px] items-center justify-between pointer-events-auto">
        <div className="flex h-12 w-full items-center justify-between rounded-full border border-white/[0.14] bg-[rgba(20,20,24,0.82)] px-2 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-[18px]">
          {/* Brand Pill */}
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="group flex items-center gap-2.5 rounded-full pl-1 pr-3 py-1 transition-colors hover:bg-white/5"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary font-mono text-xs font-bold text-ink transition-transform duration-200 group-hover:scale-105">
              {profile.initials[0]}
            </span>
            <span className="font-sans text-[13px] font-medium tracking-tight text-primary">
              {profile.name}
            </span>
          </Link>

          {/* Center Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-1 rounded-full bg-white/[0.03] p-1 border border-white/[0.06]"
          >
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-4 py-1 font-sans text-[13px] transition-colors ${
                    active
                      ? "text-primary font-medium"
                      : "text-muted hover:text-primary"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white/12 border border-white/10"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right CTA + Mobile Trigger */}
          <div className="flex items-center gap-2">
            {!isCraft && (
              <Link
                href="/contact"
                className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-[12px] font-semibold transition-transform duration-200 hover:-translate-y-0.5 ${
                  isActive("/contact")
                    ? "bg-primary text-ink"
                    : "bg-lime text-ink"
                }`}
              >
                <span>Get in touch</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            )}

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label="Toggle navigation menu"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-primary md:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
            className="mx-auto mt-2 max-w-[940px] rounded-3xl border border-white/14 bg-[#18181e]/95 p-5 shadow-2xl backdrop-blur-xl md:hidden pointer-events-auto"
          >
            <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className={`rounded-2xl px-4 py-3 font-sans text-base transition-colors ${
                  pathname === "/"
                    ? "bg-white/10 text-primary"
                    : "text-muted hover:text-primary"
                }`}
              >
                00 // Home
              </Link>
              {navItems.map((item, i) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-2xl px-4 py-3 font-sans text-base transition-colors ${
                    isActive(item.href)
                      ? "bg-white/10 text-primary"
                      : "text-muted hover:text-primary"
                  }`}
                >
                  0{i + 1} // {item.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-lime px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-ink"
              >
                <span>Get in touch</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
