"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { soundEngine } from "@/lib/audio/soundEngine";
import { SectionLabel } from "@/components/ui/SectionLabel";

const SceneCanvas = dynamic(
  () => import("@/components/three/SceneCanvas").then((m) => m.SceneCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center rounded-2xl border border-border bg-surface">
        <div className="h-32 w-32 rounded-full border border-electric/40" />
      </div>
    ),
  }
);

const AudioWaves = dynamic(
  () => import("@/components/three/AudioWaves").then((m) => m.AudioWaves),
  { ssr: false }
);

export function NoiseCancellation() {
  const [ancActive, setAncActive] = useState(true);
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="anc"
      className="section-auto-vis border-t border-border bg-void py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionLabel index="04" category="Adaptive Noise Cancellation" />
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-text sm:text-5xl">
            Silence everything else.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
            Switch between environmental awareness and pure acoustic focus.
            Six-microphone real-time phase cancellation attenuates external
            distractions without compressing musical detail.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              aria-pressed={ancActive}
              onClick={() => {
                const next = !ancActive;
                setAncActive(next);
                soundEngine.playAncTransition(next);
                if (!next) {
                  soundEngine.playAnotherTrack();
                }
              }}
              className={`inline-flex min-h-12 items-center gap-3 rounded-full border px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-200 ${
                ancActive
                  ? "border-electric bg-electric text-white hover:bg-electric-hover"
                  : "border-border bg-surface text-text hover:border-electric/60"
              }`}
            >
              {ancActive ? (
                <VolumeX className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Volume2 className="h-4 w-4" aria-hidden="true" />
              )}
              <span>
                {ancActive ? "Focus Mode: ANC Active" : "Ambient Mode: Pass-Through"}
              </span>
            </button>

            <span
              aria-live="polite"
              className="font-mono text-xs uppercase tracking-[0.14em] text-muted"
            >
              {ancActive ? "External noise attenuated" : "Ambient sound open"}
            </span>
          </div>

          <p className="mt-4 text-xs text-muted/75">
            Interactive visual metaphor &mdash; not a live acoustic demonstration.
          </p>
        </div>

        <div className="relative h-[320px] w-full sm:h-[420px] lg:col-span-6">
          <SceneCanvas
            cameraPosition={[0, 0, 5.4]}
            fov={42}
            className="h-full w-full"
            ariaLabel={
              ancActive
                ? "Visual metaphor showing external noise waves attenuated in Focus mode"
                : "Visual metaphor showing open ambient sound waves"
            }
          >
            <AudioWaves
              mode="anc"
              ancActive={ancActive}
              reducedMotion={reducedMotion}
            />
          </SceneCanvas>
        </div>
      </div>
    </section>
  );
}
