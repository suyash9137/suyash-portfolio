import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { DoodleDisconnected } from "@/components/Doodles";

export default function NotFound() {
  return (
    <div className="bg-grid-matrix flex min-h-[82vh] items-center justify-center px-4 pt-28 pb-20">
      <div className="mx-auto max-w-xl text-center">
        <span className="editorial-pill mb-6">
          <span className="h-1.5 w-1.5 rounded-full bg-tomato" />
          <span>404 // SIGNAL LOST</span>
        </span>

        <div className="my-4 flex justify-center">
          <DoodleDisconnected className="h-28 w-60 text-tomato" />
        </div>

        <h1 className="font-display text-5xl uppercase tracking-tight text-primary sm:text-7xl">
          ROUTE NOT{" "}
          <span className="font-serif italic font-normal lowercase text-lime">
            found.
          </span>
        </h1>

        <p className="mx-auto mt-4 max-w-md font-mono text-xs leading-relaxed text-muted">
          The page you&apos;re looking for isn&apos;t wired up at this address.
          Head back to the homepage or explore the work archive.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="lime-cta">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to home</span>
          </Link>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-surface px-5 py-3 font-mono text-xs text-primary transition-colors hover:border-lime hover:text-lime"
          >
            <span>Explore work</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
