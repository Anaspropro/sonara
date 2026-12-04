"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { EXPLODED_PARTS, PRODUCT_FINISHES } from "@/lib/constants";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { registerGsapPlugins } from "@/lib/animations/registerPlugins";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { FeatureCallout } from "@/components/ui/FeatureCallout";
import { StaticHeadphonesPoster } from "@/components/ui/StaticHeadphonesPoster";

const SceneCanvas = dynamic(
  () => import("@/components/three/SceneCanvas").then((m) => m.SceneCanvas),
  {
    ssr: false,
    loading: () => (
      <StaticHeadphonesPoster
        finish={PRODUCT_FINISHES[0]}
        exploded
        className="h-full w-full"
        label="Exploded view of SONARA ONE internal components"
      />
    ),
  }
);

const HeadphonesModel = dynamic(
  () => import("@/components/three/HeadphonesModel").then((m) => m.HeadphonesModel),
  { ssr: false }
);

export function Engineering() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [explodeProgress, setExplodeProgress] = useState(0.75);

  useGSAP(
    () => {
      if (reducedMotion) return;
      registerGsapPlugins();

      const progressObj = { value: 0 };

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 70%",
        end: "bottom 40%",
        scrub: 0.6,
        onUpdate: (self) => {
          // Separate to 1.0 in middle of section, then reassemble gently
          const p = self.progress;
          const arch = p <= 0.5 ? p * 2 : (1 - p) * 2;
          progressObj.value = Math.min(1, Math.max(0, arch * 1.15));
          setExplodeProgress(progressObj.value);
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="engineering"
      ref={sectionRef}
      className="section-auto-vis border-t border-border bg-void py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <SectionLabel index="02" category="Engineering & Architecture" />
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-text sm:text-5xl">
            Built from the inside out.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted">
            Every layer of SONARA ONE is modular and acoustically isolated.
            Scroll through the assembly—or use the inspection control—to
            separate the ear cup, planar driver, spatial DSP, and memory-foam
            cushion.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="relative h-[340px] w-full sm:h-[460px]">
              <SceneCanvas
                finish={PRODUCT_FINISHES[0]}
                exploded={explodeProgress > 0.3}
                cameraPosition={[0, 0.25, 4.9]}
                fov={40}
                className="h-full w-full"
                ariaLabel="Exploded 3D acoustic assembly of SONARA ONE"
              >
                <HeadphonesModel
                  finish={PRODUCT_FINISHES[0]}
                  explodedProgress={explodeProgress}
                  floatEnabled={!reducedMotion}
                  pointerParallax={false}
                  baseRotationY={0.18}
                  scale={0.95}
                />
              </SceneCanvas>
            </div>

            {/* Accessible manual inspection slider for keyboard/touch/reduced-motion */}
            <div className="mt-5 flex flex-col gap-2 rounded-xl border border-border bg-surface/80 p-4 sm:flex-row sm:items-center sm:justify-between">
              <label
                htmlFor="explode-slider"
                className="text-xs font-medium uppercase tracking-[0.16em] text-muted"
              >
                Assembly Separation ({Math.round(explodeProgress * 100)}%)
              </label>
              <input
                id="explode-slider"
                type="range"
                min={0}
                max={100}
                value={Math.round(explodeProgress * 100)}
                onChange={(e) => setExplodeProgress(Number(e.target.value) / 100)}
                className="h-2 w-full cursor-pointer accent-electric sm:max-w-xs"
              />
            </div>
          </div>

          <div className="grid gap-6 lg:col-span-5">
            {EXPLODED_PARTS.map((part) => (
              <FeatureCallout
                key={part.id}
                index={part.index}
                title={part.title}
                description={part.description}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
