"use client";

import React from "react";
import Link from "next/link";
import { RefreshCcw, ArrowLeft } from "lucide-react";
import { DoodleDisconnected } from "@/components/Doodles";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="bg-dot-matrix flex min-h-screen items-center justify-center px-4 pt-24 pb-20">
      <div className="max-w-lg rounded-3xl border border-white/10 bg-surface p-8 text-center sm:p-10">
        <div className="flex justify-center">
          <DoodleDisconnected className="h-24 w-52 text-tomato" />
        </div>
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-tomato">
          ERROR // RUNTIME INTERRUPTION
        </p>
        <h1 className="mt-3 font-sans text-3xl font-light text-primary sm:text-4xl">
          Something <em className="font-serif italic">stumbled.</em>
        </h1>
        <p className="mt-3 font-mono text-xs leading-relaxed text-muted">
          An unexpected error interrupted this view. You can retry loading it or
          head back to the homepage.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={reset} className="lime-cta">
            <RefreshCcw className="h-3.5 w-3.5" />
            <span>Try again</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#16161a] px-5 py-3 font-mono text-xs text-primary hover:border-lime hover:text-lime"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Go home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
