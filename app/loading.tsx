import React from "react";
import { DoodleSpark } from "@/components/Doodles";

export default function Loading() {
  return (
    <div className="bg-dot-matrix flex min-h-screen flex-col items-center justify-center gap-4 px-4">
      <DoodleSpark className="h-10 w-10 animate-spin text-lime" />
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
        Loading view...
      </p>
    </div>
  );
}
