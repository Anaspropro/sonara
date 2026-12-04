"use client";

import dynamic from "next/dynamic";
import { ArrowRight } from "lucide-react";
import { BRAND, PRODUCT_FINISHES } from "@/lib/constants";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { soundEngine } from "@/lib/audio/soundEngine";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { StaticHeadphonesPoster } from "@/components/ui/StaticHeadphonesPoster";
import type { FinishId } from "@/types/product";

const SceneCanvas = dynamic(
  () => import("@/components/three/SceneCanvas").then((m) => m.SceneCanvas),
  {
    ssr: false,
    loading: () => (
      <StaticHeadphonesPoster
        finish={PRODUCT_FINISHES[0]}
        className="h-full w-full"
        label="Loading 3D SONARA ONE preview"
      />
    ),
  }
);

const HeadphonesModel = dynamic(
  () => import("@/components/three/HeadphonesModel").then((m) => m.HeadphonesModel),
  { ssr: false }
);

interface FinalCTAProps {
  selectedFinishId: FinishId;
  onOpenEnquiry: () => void;
}

export function FinalCTA({ selectedFinishId, onOpenEnquiry }: FinalCTAProps) {
  const reducedMotion = useReducedMotion();
  const activeFinish =
    PRODUCT_FINISHES.find((f) => f.id === selectedFinishId) ?? PRODUCT_FINISHES[0];

  return (
    <section
      id="experience"
      className="section-auto-vis border-t border-border bg-surface py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 rounded-3xl border border-border bg-void/90 p-8 sm:p-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionLabel index="07" category="Final Call to Action" />
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-text sm:text-5xl">
              Listen differently.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted">
              {BRAND.product} in{" "}
              <span className="font-medium text-text">{activeFinish.name}</span>.
              Conceptual launch price{" "}
              <span className="font-mono text-text">{BRAND.conceptPrice}</span>.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playUiTick();
                  onOpenEnquiry();
                }}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-electric px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:bg-electric-hover active:scale-[0.98]"
              >
                <span>Experience SONARA</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-4 text-xs text-muted/75">
              Opens a concept enquiry demonstration modal &mdash; no checkout or payment.
            </p>
          </div>

          <div className="h-[280px] w-full sm:h-[320px] lg:col-span-6">
            <SceneCanvas
              finish={activeFinish}
              cameraPosition={[0, 0.2, 4.5]}
              fov={38}
              className="h-full w-full"
              ariaLabel={`Interactive 360-degree view of SONARA ONE in ${activeFinish.name} finish`}
            >
              <HeadphonesModel
                finish={activeFinish}
                floatEnabled={!reducedMotion}
                pointerParallax={false}
                baseRotationY={-0.35}
                scale={1.04}
              />
            </SceneCanvas>
          </div>
        </div>
      </div>
    </section>
  );
}
