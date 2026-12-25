import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { projects } from "@/lib/data";
import { Reveal } from "@/components/MotionPrimitives";
import { ProjectSchematic } from "@/components/Doodles";

export const generateStaticParams = () =>
  projects.map((p) => ({ slug: p.slug }));

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = projects[idx];
  const prevProject = projects[(idx - 1 + projects.length) % projects.length];
  const nextProject = projects[(idx + 1) % projects.length];

  return (
    <article className="bg-grid-matrix min-h-screen pt-28 pb-24 md:pt-36">
      <div className="mx-auto max-w-editorial px-4 sm:px-6">
        {/* Back Link */}
        <Link
          href="/work"
          className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-lime"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to all work</span>
        </Link>

        {/* Case Study Hero */}
        <Reveal className="mt-8 border-b border-white/[0.08] pb-10">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
            <span
              style={{ backgroundColor: project.accentHex }}
              className="rounded-full px-3 py-1 font-semibold uppercase text-ink"
            >
              {project.classification}
            </span>
            <span className="text-muted">PROJECT {project.number}</span>
            {project.flagship && (
              <span className="rounded-full border border-lime/40 px-3 py-1 text-lime">
                FLAGSHIP
              </span>
            )}
          </div>

          <h1 className="mt-5 font-sans text-4xl font-light tracking-tight text-primary sm:text-6xl">
            {project.title}{" "}
            <em className="block font-serif italic font-normal text-muted sm:inline">
              — {project.subtitle}
            </em>
          </h1>

          <p className="mt-6 max-w-3xl font-mono text-sm leading-relaxed text-muted">
            {project.overview}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="lime-cta"
              >
                <span>Visit live site</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-surface px-5 py-3 font-mono text-xs text-primary transition-colors hover:border-lime hover:text-lime"
            >
              <span>All projects</span>
            </Link>
          </div>
        </Reveal>

        {/* Tech Stack Bar */}
        <Reveal className="mt-8">
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-surface px-5 py-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              TECH STACK:
            </span>
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-white/10 bg-[#16161a] px-3 py-1 font-mono text-xs text-primary"
              >
                {tech}
              </span>
            ))}
          </div>
        </Reveal>

        {/* 01 Problem & 02 Solution */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Reveal className="rounded-3xl border border-white/10 bg-surface p-7 sm:p-8">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-primary">01 // PROBLEM &amp; MOTIVATION</span>
              <span className="text-tomato">CHALLENGE</span>
            </div>
            <p className="mt-5 font-sans text-base leading-relaxed text-muted">
              {project.problem}
            </p>
          </Reveal>

          <Reveal
            delay={0.06}
            className="rounded-3xl border border-white/10 bg-surface p-7 sm:p-8"
          >
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-primary">02 // SOLUTION &amp; APPROACH</span>
              <span className="text-lime">ENGINEERED</span>
            </div>
            <p className="mt-5 font-sans text-base leading-relaxed text-muted">
              {project.solution}
            </p>
          </Reveal>
        </div>

        {/* 03 System Workflow / Architecture */}
        <Reveal className="mt-8 rounded-3xl border border-white/10 bg-surface p-7 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
            <span className="text-primary">03 // SYSTEM WORKFLOW</span>
            <span className="text-muted">ARCHITECTURE FLOW</span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.pipeline.map((node, i) => (
              <div
                key={node.step}
                className="relative rounded-2xl border border-white/10 bg-[#16161a] p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-lime">
                    {node.step}
                  </span>
                  {i < project.pipeline.length - 1 && (
                    <ArrowRight className="hidden h-3.5 w-3.5 text-muted lg:block" />
                  )}
                </div>
                <h2 className="mt-3 font-sans text-base font-medium text-primary">
                  {node.label}
                </h2>
                <p className="mt-1 font-mono text-[11px] text-muted">
                  {node.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* 04 Key Features & Visual Placeholder */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Reveal className="rounded-3xl border border-white/10 bg-surface p-7 sm:p-8 lg:col-span-6">
            <p className="font-mono text-xs text-primary">04 // KEY FEATURES</p>
            <ul className="mt-6 space-y-4">
              {project.features.map((feat) => (
                <li key={feat} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                  <span className="font-sans text-sm leading-relaxed text-muted">
                    {feat}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal
            delay={0.06}
            className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#16161a] p-7 sm:p-8 lg:col-span-6"
          >
            <div className="flex items-center justify-between font-mono text-[11px] text-muted">
              <span>SYSTEM SCHEMATIC // {project.number}</span>
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: project.accentHex }}
              />
            </div>

            <div className="my-6">
              <ProjectSchematic
                slug={project.slug}
                accentHex={project.accentHex}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-4 font-mono text-[11px] text-muted">
              <span>Disciplines: {project.disciplines.join(" · ")}</span>
              <span style={{ color: project.accentHex }}>
                {project.category.toUpperCase()}
              </span>
            </div>
          </Reveal>
        </div>

        {/* Previous / Next Navigation */}
        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-10 sm:grid-cols-2">
          <Link
            href={`/work/${prevProject.slug}`}
            className="group rounded-2xl border border-white/10 bg-surface p-6 transition-colors hover:border-lime/50 hover:bg-elevated"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
              <span>PREVIOUS PROJECT</span>
            </span>
            <p className="mt-2 font-sans text-xl font-medium text-primary">
              {prevProject.title}
            </p>
            <p className="font-serif text-sm italic text-muted">
              {prevProject.subtitle}
            </p>
          </Link>

          <Link
            href={`/work/${nextProject.slug}`}
            className="group rounded-2xl border border-white/10 bg-surface p-6 text-left transition-colors hover:border-lime/50 hover:bg-elevated sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
              <span>NEXT PROJECT</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
            <p className="mt-2 font-sans text-xl font-medium text-primary">
              {nextProject.title}
            </p>
            <p className="font-serif text-sm italic text-muted">
              {nextProject.subtitle}
            </p>
          </Link>
        </div>
      </div>
    </article>
  );
}
