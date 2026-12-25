import React from "react";
import type { Metadata } from "next";
import CraftShowcase from "@/components/CraftShowcase";
import { profile } from "@/lib/data";

export const metadata: Metadata = {
  title: `Craft — ${profile.name}`,
  description:
    "Four engineering and design disciplines: Full-Stack Systems, AI Engineering, Data Science & Analytics, and Interface Design.",
};

export default function CraftPage() {
  return <CraftShowcase />;
}
