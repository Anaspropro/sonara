"use client";

import dynamic from "next/dynamic";
import { PRODUCT_FINISHES } from "@/lib/constants";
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
        label="Loading 3D SONARA ONE finish configurator"
      />
    ),
  }
);

const HeadphonesModel = dynamic(
  () => import("@/components/three/HeadphonesModel").then((m) => m.HeadphonesModel),
  { ssr: false }
);

interface ConfiguratorProps {
  selectedFinishId: FinishId;
  onSelectFinish: (id: FinishId) => void;
}

export function Configurator({
  selectedFinishId,
  onSelectFinish,
}: ConfiguratorProps) {
  const reducedMotion = useReducedMotion();
  const activeFinish =
    PRODUCT_FINISHES.find((f) => f.id === selectedFinishId) ?? PRODUCT_FINISHES[0];

  return (
    <section
      id="configurator"
      className="section-auto-vis border-t border-border bg-void py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionLabel index="06" category="Product Configurator" />
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-text sm:text-5xl">
            Find your frequency.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted">
            Three anodized aluminium finishes paired with matched memory-foam
            cushions. Select a finish to inspect its material response in real
            time.
          </p>

          <div
            role="group"
            aria-label="Select SONARA ONE finish"
            className="mt-8 grid gap-3"
          >
            {PRODUCT_FINISHES.map((finish) => {
              const selected = finish.id === activeFinish.id;
              return (
                <button
                  key={finish.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    onSelectFinish(finish.id);
                    soundEngine.playFinishTone(finish.id);
                  }}
                  className={`flex min-h-16 w-full items-center gap-4 rounded-xl border p-4 text-left transition-colors duration-200 ${
                    selected
                      ? "border-electric bg-elevated"
                      : "border-border bg-surface/60 hover:border-steel"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="h-8 w-8 shrink-0 rounded-full border border-white/15"
                    style={{ backgroundColor: finish.swatchHex }}
                  />
                  <span className="flex-1">
                    <span className="block font-display text-base font-medium text-text">
                      {finish.name}
                    </span>
                    <span className="block text-xs text-muted">
                      {finish.tagline}
                    </span>
                  </span>
                  <span
                    className={`font-mono text-xs uppercase tracking-[0.14em] ${
                      selected ? "text-electric" : "text-muted/60"
                    }`}
                  >
                    {selected ? "Selected" : "Select"}
                  </span>
                </button>
              );
            })}
          </div>

          <p aria-live="polite" className="mt-5 text-sm leading-relaxed text-muted">
            <span className="font-medium text-text">{activeFinish.name}:</span>{" "}
            {activeFinish.description}
          </p>
        </div>

        <div className="h-[340px] w-full sm:h-[460px] lg:col-span-7">
          <SceneCanvas
            finish={activeFinish}
            cameraPosition={[0, 0.2, 4.5]}
            fov={38}
            className="h-full w-full"
            ariaLabel={`3D configurator showing SONARA ONE in ${activeFinish.name} finish`}
          >
            <HeadphonesModel
              finish={activeFinish}
              floatEnabled={!reducedMotion}
              pointerParallax={!reducedMotion}
              baseRotationY={-0.42}
              scale={1.06}
            />
          </SceneCanvas>
        </div>
      </div>
    </section>
  );
}
