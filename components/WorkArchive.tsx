"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  motion,
  AnimatePresence,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Disc,
  LayoutList,
  TableProperties,
} from "lucide-react";
import { projects, type Project } from "@/lib/data";
import { EASE_EDITORIAL, useLenis } from "./MotionPrimitives";
import { ProjectSchematic } from "./Doodles";

type ViewMode = "dial" | "list" | "index";

const categories = [
  "All",
  "Full-Stack",
  "AI & ML",
  "Data & Systems",
  "Design",
] as const;

export default function WorkArchive() {
  const searchParams = useSearchParams();
  const initialFilter = searchParams.get("filter");
  const initialView = searchParams.get("view");
  const lenis = useLenis();

  const [viewMode, setViewMode] = useState<ViewMode>("dial");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [dialProgress, setDialProgress] = useState<number>(0);

  const dialRunwayRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: dialRunwayRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    if (
      initialFilter &&
      categories.includes(initialFilter as (typeof categories)[number])
    ) {
      setActiveCategory(initialFilter);
      setActiveIndex(0);
    }
    if (initialView === "dial" || initialView === "list" || initialView === "index") {
      setViewMode(initialView);
    }
  }, [initialFilter, initialView]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter(
      (p) =>
        p.category === activeCategory || p.disciplines.includes(activeCategory)
    );
  }, [activeCategory]);

  // Synchronize desktop scroll position inside the dial runway with the active dial index
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (viewMode !== "dial" || filteredProjects.length <= 1) return;
    if (typeof window !== "undefined" && window.innerWidth < 1024) return;
    setDialProgress(latest);
    const nextIdx = Math.min(
      filteredProjects.length - 1,
      Math.max(0, Math.round(latest * (filteredProjects.length - 1)))
    );
    setActiveIndex(nextIdx);
  });

  const safeIndex = Math.min(
    activeIndex,
    Math.max(0, filteredProjects.length - 1)
  );
  const currentProject: Project | undefined = filteredProjects[safeIndex];

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setActiveIndex(0);
    setDialProgress(0);
  };

  const scrollToDialIndex = (idx: number) => {
    const clamped = Math.max(0, Math.min(filteredProjects.length - 1, idx));
    setActiveIndex(clamped);

    if (
      typeof window !== "undefined" &&
      window.innerWidth >= 1024 &&
      dialRunwayRef.current &&
      filteredProjects.length > 1
    ) {
      const rect = dialRunwayRef.current.getBoundingClientRect();
      const runwayTop = rect.top + window.scrollY;
      const scrollable = Math.max(
        1,
        dialRunwayRef.current.offsetHeight - window.innerHeight
      );
      const targetY =
        runwayTop + (clamped / (filteredProjects.length - 1)) * scrollable;

      if (lenis) {
        lenis.scrollTo(targetY, { duration: 0.85 });
      } else {
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }
    }
  };

  const stepDial = (delta: number) => {
    if (filteredProjects.length === 0) return;
    const next =
      (safeIndex + delta + filteredProjects.length) % filteredProjects.length;
    scrollToDialIndex(next);
  };

  const activeAccent = currentProject?.accentHex || "#d6ff3d";
  const effectiveProgress =
    filteredProjects.length > 1
      ? Math.max(dialProgress, safeIndex / (filteredProjects.length - 1))
      : 1;

  return (
    <div className="mx-auto max-w-editorial px-4 pt-28 pb-20 sm:px-6 md:pt-32">
      {/* Editorial Header + View Switcher */}
      <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-7 md:flex-row md:items-end">
        <div>
          <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: activeAccent }}
            />
            <span>
              {viewMode === "dial"
                ? "02 // WORK ARCHIVE · SCROLL-DRIVEN PROJECT DIAL"
                : "INDEX // 02 · SELECTED WORK ARCHIVE"}
            </span>
          </p>
          <h1 className="mt-3 font-sans text-4xl font-light tracking-tight text-primary sm:text-6xl">
            Selected <em className="font-serif italic font-normal">Work</em>
          </h1>
          <p className="mt-3 max-w-xl font-mono text-xs leading-relaxed text-muted">
            Systems across full-stack engineering, applied AI &amp; IoT,
            deterministic retrieval, and hospitality product design.
          </p>
        </div>

        {/* View Mode Switcher: Dial / List / Index */}
        <div
          role="tablist"
          aria-label="Archive view mode"
          className="inline-flex self-start rounded-full border border-white/10 bg-surface p-1 md:self-auto"
        >
          {(
            [
              { id: "dial", label: "Dial", icon: Disc },
              { id: "list", label: "List", icon: LayoutList },
              { id: "index", label: "Index", icon: TableProperties },
            ] as const
          ).map(({ id, label, icon: Icon }) => {
            const active = viewMode === id;
            return (
              <button
                key={id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setViewMode(id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-xs transition-colors ${
                  active
                    ? "bg-lime font-semibold text-ink"
                    : "text-muted hover:text-primary"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const count =
              cat === "All"
                ? projects.length
                : projects.filter(
                    (p) => p.category === cat || p.disciplines.includes(cat)
                  ).length;
            const active = activeCategory === cat;

            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => handleCategoryChange(cat)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? "border-lime bg-lime font-semibold text-ink"
                    : "border-white/10 bg-surface text-muted hover:border-white/25 hover:text-primary"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    active ? "bg-black/15 text-ink" : "bg-white/5 text-muted"
                  }`}
                >
                  0{count}
                </span>
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          Showing {String(filteredProjects.length).padStart(2, "0")} of{" "}
          {String(projects.length).padStart(2, "0")}
        </span>
      </div>

      {/* MODE 1: SCROLL-DRIVEN RADIAL DIAL VIEW */}
      {viewMode === "dial" && currentProject && (
        <div
          ref={dialRunwayRef}
          style={{
            minHeight:
              filteredProjects.length > 1
                ? `${Math.max(200, filteredProjects.length * 68)}svh`
                : "auto",
          }}
          className="relative mt-8"
        >
          <div className="lg:sticky lg:top-20 flex flex-col justify-between rounded-[28px] border border-white/10 bg-surface/55 p-5 sm:p-8 lg:min-h-[calc(100svh-104px)] lg:p-10">
            <div className="my-auto grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              {/* Left Radial Arc Dial (Desktop) / Compact Cards (Mobile) */}
              <div className="relative flex flex-col items-center justify-center lg:col-span-5">
                {/* Large Radial Circle Ring on Desktop */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-48 top-1/2 hidden h-[480px] w-[480px] -translate-y-1/2 rounded-full border border-white/[0.08] lg:block"
                >
                  <span
                    style={{ backgroundColor: activeAccent }}
                    className="absolute right-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 translate-x-1/2 rounded-full shadow-[0_0_16px_currentColor]"
                  />
                </div>

                {/* Desktop Radial Arc Cards */}
                <div className="relative hidden h-[420px] w-full items-center lg:flex">
                  {filteredProjects.map((proj, idx) => {
                    const delta = idx - safeIndex;
                    const isSelected = idx === safeIndex;
                    const angleDeg = delta * 30;
                    const angleRad = (angleDeg * Math.PI) / 180;
                    const radius = 210;
                    const x = Math.cos(angleRad) * radius - radius + 48;
                    const y = Math.sin(angleRad) * radius;
                    const visible = Math.abs(delta) <= 2;

                    return (
                      <motion.button
                        key={proj.slug}
                        type="button"
                        onClick={() => scrollToDialIndex(idx)}
                        animate={{
                          x,
                          y,
                          rotate: delta * 4,
                          scale: isSelected ? 1 : 0.88,
                          opacity: !visible ? 0 : isSelected ? 1 : 0.42,
                        }}
                        transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
                        style={{
                          borderColor: isSelected
                            ? proj.accentHex
                            : "rgba(255,255,255,0.12)",
                          pointerEvents: visible ? "auto" : "none",
                        }}
                        className={`absolute left-0 w-full max-w-[300px] rounded-2xl border-2 bg-[#16161a] p-4 text-left shadow-xl transition-shadow ${
                          isSelected
                            ? "z-20 shadow-[0_0_40px_rgba(214,255,61,0.12)]"
                            : "z-10 hover:opacity-80"
                        }`}
                      >
                        <div className="flex items-center justify-between font-mono text-[10px]">
                          <span className="text-muted">{proj.number} //</span>
                          <span
                            style={{ backgroundColor: proj.accentHex }}
                            className="rounded-full px-2 py-0.5 font-semibold uppercase text-ink"
                          >
                            {proj.category}
                          </span>
                        </div>

                        <div className="my-2.5 overflow-hidden rounded-xl border border-white/[0.06] bg-surface/60 px-3 py-2">
                          <div className="max-h-20 overflow-hidden opacity-90">
                            <ProjectSchematic
                              slug={proj.slug}
                              accentHex={proj.accentHex}
                            />
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <p className="truncate font-sans text-base font-semibold text-primary">
                              {proj.title}
                            </p>
                            <p className="truncate font-mono text-[10px] text-muted">
                              {proj.subtitle}
                            </p>
                          </div>
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0"
                            style={{
                              color: isSelected ? proj.accentHex : "#b5b5ad",
                            }}
                          />
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Mobile & Tablet Compact Selector Pills */}
                <div className="flex w-full gap-2 overflow-x-auto pb-2 lg:hidden">
                  {filteredProjects.map((proj, idx) => {
                    const isSelected = idx === safeIndex;
                    return (
                      <button
                        key={proj.slug}
                        type="button"
                        onClick={() => scrollToDialIndex(idx)}
                        className={`shrink-0 rounded-2xl border px-4 py-2.5 text-left transition-colors ${
                          isSelected
                            ? "border-lime bg-[#16161a] text-primary"
                            : "border-white/10 bg-[#16161a]/60 text-muted"
                        }`}
                      >
                        <span className="block font-mono text-[10px] text-lime">
                          {proj.number}
                        </span>
                        <span className="font-sans text-sm font-medium">
                          {proj.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Active Project Detail */}
              <div className="lg:col-span-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentProject.slug}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                    className="rounded-3xl border border-white/10 bg-[#16161a] p-6 sm:p-8"
                  >
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        style={{ backgroundColor: currentProject.accentHex }}
                        className="rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase text-ink"
                      >
                        {currentProject.classification}
                      </span>
                      {currentProject.flagship && (
                        <span className="rounded-full border border-lime/40 px-3 py-1 font-mono text-[11px] text-lime">
                          FLAGSHIP
                        </span>
                      )}
                    </div>

                    <h2 className="mt-5 font-sans text-3xl font-medium tracking-tight text-primary sm:text-5xl">
                      {currentProject.title}{" "}
                      <span className="block font-serif italic font-normal text-muted sm:inline">
                        — {currentProject.subtitle}
                      </span>
                    </h2>

                    <p className="mt-5 font-mono text-xs leading-relaxed text-muted sm:text-sm">
                      {currentProject.overview}
                    </p>

                    <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {currentProject.pipeline.map((node) => (
                        <div
                          key={node.step}
                          className="rounded-xl border border-white/[0.07] bg-surface px-3 py-2.5"
                        >
                          <span className="font-mono text-[10px] text-lime">
                            {node.step}
                          </span>
                          <p className="mt-0.5 font-sans text-xs font-medium text-primary">
                            {node.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {currentProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/10 bg-surface px-3 py-1 font-mono text-[11px] text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-6">
                      <Link
                        href={`/work/${currentProject.slug}`}
                        className="lime-cta"
                      >
                        <span>View case study</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>

                      {currentProject.link && (
                        <a
                          href={currentProject.link}
                          target="_blank"
                          rel="noreferrer"
                          className="editorial-link inline-flex items-center gap-1.5 font-mono text-xs text-primary hover:text-lime"
                        >
                          <span>Visit live deployment</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Dial Bottom Status & Progress Strip */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5 font-mono text-xs">
              <span className="text-primary">
                {String(safeIndex + 1).padStart(2, "0")} /{" "}
                {String(filteredProjects.length).padStart(2, "0")}{" "}
                <span className="text-muted">
                  {currentProject.category.toUpperCase()} —{" "}
                  {currentProject.title.toUpperCase()}
                </span>
              </span>

              <div className="flex items-center gap-4">
                <span className="hidden text-[10px] tracking-widest text-muted sm:inline">
                  SCROLL TO ROTATE DIAL
                </span>
                <div className="hidden h-1 w-24 overflow-hidden rounded-full bg-white/10 sm:block">
                  <div
                    className="h-full rounded-full transition-all duration-200"
                    style={{
                      width: `${Math.max(16, Math.round(effectiveProgress * 100))}%`,
                      backgroundColor: activeAccent,
                    }}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepDial(-1)}
                    aria-label="Previous project"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#16161a] text-primary transition-colors hover:border-lime hover:text-lime"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepDial(1)}
                    aria-label="Next project"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#16161a] text-primary transition-colors hover:border-lime hover:text-lime"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: LIST VIEW */}
      {viewMode === "list" && (
        <div className="mt-10 space-y-6">
          {filteredProjects.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                delay: i * 0.04,
                ease: EASE_EDITORIAL,
              }}
            >
              <Link
                href={`/work/${project.slug}`}
                data-cursor="VIEW ↗"
                className="group grid grid-cols-1 items-center gap-6 rounded-2xl border border-hairline bg-surface p-6 transition-all duration-200 hover:-translate-y-1 hover:border-lime/50 hover:bg-elevated md:grid-cols-12 md:p-8"
              >
                <div className="md:col-span-7">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px]">
                    <span className="text-muted">{project.number} //</span>
                    <span
                      style={{ backgroundColor: project.accentHex }}
                      className="rounded-full px-2.5 py-0.5 font-semibold text-ink"
                    >
                      {project.category}
                    </span>
                    <span className="text-muted">{project.classification}</span>
                  </div>

                  <h2 className="mt-3 font-sans text-2xl font-medium tracking-tight text-primary sm:text-3xl">
                    {project.title}{" "}
                    <span className="font-serif italic font-normal text-muted">
                      — {project.subtitle}
                    </span>
                  </h2>

                  <p className="mt-2.5 font-mono text-xs leading-relaxed text-muted">
                    {project.overview}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-4 md:col-span-5 md:items-end">
                  <div className="flex flex-wrap gap-1.5 md:justify-end">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-[#16161a] px-2.5 py-1 font-mono text-[11px] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#16161a] px-4 py-2 font-mono text-xs text-primary transition-colors group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
                    <span>Open case study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}

      {/* MODE 3: INDEX VIEW */}
      {viewMode === "index" && (
        <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-surface">
          <div className="hidden grid-cols-12 border-b border-white/10 bg-[#16161a] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted md:grid">
            <span className="col-span-1">NO.</span>
            <span className="col-span-4">PROJECT</span>
            <span className="col-span-3">DISCIPLINE</span>
            <span className="col-span-3">STACK</span>
            <span className="col-span-1 text-right">CASE</span>
          </div>

          <div className="divide-y divide-white/[0.06]">
            {filteredProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                data-cursor="OPEN ↗"
                className="group grid grid-cols-1 items-center gap-3 px-6 py-5 transition-colors hover:bg-elevated md:grid-cols-12"
              >
                <span className="font-mono text-xs text-muted md:col-span-1">
                  {project.number}
                </span>

                <div className="md:col-span-4">
                  <p className="font-sans text-lg font-medium text-primary transition-colors group-hover:text-lime">
                    {project.title}
                  </p>
                  <p className="font-serif text-sm italic text-muted">
                    {project.subtitle}
                  </p>
                </div>

                <div className="md:col-span-3">
                  <span
                    style={{ borderColor: `${project.accentHex}55` }}
                    className="inline-flex items-center gap-2 rounded-full border bg-[#16161a] px-3 py-1 font-mono text-[11px] text-primary"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: project.accentHex }}
                    />
                    <span>{project.category}</span>
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5 md:col-span-3">
                  {project.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex justify-end md:col-span-1">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-muted transition-all group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
