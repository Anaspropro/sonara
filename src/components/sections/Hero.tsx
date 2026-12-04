"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { BRAND, PRODUCT_FINISHES } from "@/lib/constants";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { registerGsapPlugins } from "@/lib/animations/registerPlugins";
import { StaticHeadphonesPoster } from "@/components/ui/StaticHeadphonesPoster";

const SceneCanvas = dynamic(
  () => import("@/components/three/SceneCanvas").then((m) => m.SceneCanvas),
  {
    ssr: false,
    loading: () => (
      <StaticHeadphonesPoster
        finish={PRODUCT_FINISHES[0]}
        className="h-full w-full"
        label="Loading 3D SONARA ONE headphones"
      />
    ),
  }
);

const HeadphonesModel = dynamic(
  () => import("@/components/three/HeadphonesModel").then((m) => m.HeadphonesModel),
  { ssr: false }
);

interface HeroProps {
  onOpenEnquiry: () => void;
}

export function Hero({ onOpenEnquiry }: HeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;
      registerGsapPlugins();

      gsap.from("[data-hero-reveal]", {
        y: 20,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    },
    { scope: containerRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative flex min-h-dvh items-center overflow-hidden bg-void pt-20 pb-16"
    >
      {/* Subtle radial spotlight behind product — restrained blue illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_68%_45%,rgba(71,125,255,0.12),transparent_52%)]"
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="z-10 lg:col-span-6">
          <p
            data-hero-reveal
            className="font-mono text-xs uppercase tracking-[0.24em] text-electric"
          >
            {BRAND.product} &middot; Concept Flagship
          </p>

          <h1
            id="content"
            tabIndex={-1}
            data-hero-reveal
            className="mt-4 font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-text sm:text-6xl lg:text-7xl"
          >
            {BRAND.tagline}
          </h1>

          <p
            data-hero-reveal
            className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg"
          >
            {BRAND.supportingLine} Precision-engineered wireless spatial audio
            with adaptive noise cancellation.
          </p>

          <div data-hero-reveal className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-electric px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:bg-electric-hover active:scale-[0.98]"
            >
              Discover SONARA ONE
            </button>

            <a
              href="#engineering"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-border bg-surface/60 px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-text transition-colors duration-200 hover:border-electric/60 hover:text-electric"
            >
              Explore the technology
            </a>
          </div>
        </div>

        <div className="relative h-[340px] w-full sm:h-[440px] lg:col-span-6 lg:h-[560px]">
          <SceneCanvas
            finish={PRODUCT_FINISHES[0]}
            cameraPosition={[0, 0.2, 4.4]}
            fov={38}
            className="h-full w-full"
            ariaLabel="Interactive 3D hero view of SONARA ONE Obsidian headphones"
          >
            <HeadphonesModel
              finish={PRODUCT_FINISHES[0]}
              floatEnabled={!reducedMotion}
              pointerParallax={!reducedMotion}
              baseRotationY={-0.38}
              scale={1.08}
            />
          </SceneCanvas>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#product"
        aria-label="Scroll to product introduction"
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-text"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </section>
  );
}
