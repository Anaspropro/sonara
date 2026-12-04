"use client";

import { useState } from "react";
import type { FinishId } from "@/types/product";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Introduction } from "@/components/sections/Introduction";
import { Engineering } from "@/components/sections/Engineering";
import { SpatialAudio } from "@/components/sections/SpatialAudio";
import { NoiseCancellation } from "@/components/sections/NoiseCancellation";
import { Performance } from "@/components/sections/Performance";
import { Configurator } from "@/components/sections/Configurator";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { ConceptEnquiryDialog } from "@/components/ui/ConceptEnquiryDialog";

export function SonaraShowcase() {
  const [selectedFinishId, setSelectedFinishId] = useState<FinishId>("obsidian");
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  return (
    <>
      <a
        href="#content"
        className="visually-hidden fixed top-4 left-4 z-50 rounded-lg bg-electric px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-lg"
      >
        Skip to content
      </a>

      <Navbar onOpenEnquiry={() => setEnquiryOpen(true)} />

      <main>
        <Hero onOpenEnquiry={() => setEnquiryOpen(true)} />
        <Introduction />
        <Engineering />
        <SpatialAudio />
        <NoiseCancellation />
        <Performance />
        <Configurator
          selectedFinishId={selectedFinishId}
          onSelectFinish={setSelectedFinishId}
        />
        <FinalCTA
          selectedFinishId={selectedFinishId}
          onOpenEnquiry={() => setEnquiryOpen(true)}
        />
      </main>

      <Footer />

      <ConceptEnquiryDialog
        open={enquiryOpen}
        selectedFinishId={selectedFinishId}
        onClose={() => setEnquiryOpen(false)}
      />
    </>
  );
}
