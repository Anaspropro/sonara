"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Pause, SkipForward, Volume2 } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { soundEngine, type PopTrack } from "@/lib/audio/soundEngine";
import { SectionLabel } from "@/components/ui/SectionLabel";

const SceneCanvas = dynamic(
  () => import("@/components/three/SceneCanvas").then((m) => m.SceneCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center rounded-2xl border border-border bg-void/70">
        <div className="h-40 w-40 rounded-full border border-electric/40" />
      </div>
    ),
  }
);

const AudioWaves = dynamic(
  () => import("@/components/three/AudioWaves").then((m) => m.AudioWaves),
  { ssr: false }
);

export function SpatialAudio() {
  const reducedMotion = useReducedMotion();
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<PopTrack>(() =>
    soundEngine.getCurrentTrack()
  );

  useEffect(() => {
    setMusicPlaying(soundEngine.isMusicPlaying());
    setCurrentTrack(soundEngine.getCurrentTrack());
    const unsubMusic = soundEngine.subscribeMusic(setMusicPlaying);
    const unsubTrack = soundEngine.subscribeTrack(setCurrentTrack);
    return () => {
      unsubMusic();
      unsubTrack();
    };
  }, []);

  return (
    <section
      id="spatial-audio"
      className="section-auto-vis border-t border-border bg-surface py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="order-2 h-[320px] w-full sm:h-[420px] lg:order-1 lg:col-span-6">
          <SceneCanvas
            cameraPosition={[0, 0, 5.4]}
            fov={42}
            className="h-full w-full"
            ariaLabel="Abstract 3D spatial audio wave field visualization. Drag to rotate 360 degrees or click/hover to play pop music."
          >
            <AudioWaves mode="spatial" reducedMotion={reducedMotion} />
          </SceneCanvas>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-6">
          <SectionLabel index="03" category="Spatial Audio" />
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-text sm:text-5xl">
            Enter another dimension.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
            Conceptual head-tracked spatial rendering places vocals, instruments,
            and room reflections in a 360-degree acoustic field around you—turning
            every recording into an enveloping physical stage.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              aria-pressed={musicPlaying}
              onClick={() => soundEngine.toggleMusic()}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") soundEngine.startHoverMusic();
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse") soundEngine.stopHoverMusic();
              }}
              className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-border bg-elevated px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-text transition-colors hover:border-electric hover:text-electric active:scale-[0.98]"
            >
              {musicPlaying ? (
                <Pause className="h-4 w-4 text-electric" aria-hidden="true" />
              ) : (
                <Volume2 className="h-4 w-4 text-electric" aria-hidden="true" />
              )}
              <span>{musicPlaying ? "Pause Pop Track" : "Play Pop Track"}</span>
            </button>

            <button
              type="button"
              onClick={() => soundEngine.nextTrack()}
              aria-label="Next pop track"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-void/60 px-4 py-2.5 text-xs font-mono uppercase tracking-[0.12em] text-muted transition-colors hover:border-electric hover:text-text"
            >
              <SkipForward className="h-3.5 w-3.5 text-electric" aria-hidden="true" />
              <span>Next Track</span>
            </button>
          </div>

          <p className="mt-4 font-mono text-xs text-muted">
            Track: <span className="text-text">{currentTrack.title}</span> &mdash;{" "}
            {currentTrack.artist} ({currentTrack.license})
          </p>
        </div>
      </div>
    </section>
  );
}
