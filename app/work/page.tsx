import React, { Suspense } from "react";
import type { Metadata } from "next";
import WorkArchive from "@/components/WorkArchive";
import { profile } from "@/lib/data";

export const metadata: Metadata = {
  title: `Work Archive — ${profile.name}`,
  description: "Selected projects across full-stack, AI & ML, data systems, and design.",
};

export default function WorkPage() {
  return (
    <div className="bg-grid-matrix min-h-screen">
      <Suspense
        fallback={
          <div className="mx-auto max-w-editorial px-4 pt-36 pb-24 font-mono text-xs text-muted">
            Loading archive...
          </div>
        }
      >
        <WorkArchive />
      </Suspense>
    </div>
  );
}
