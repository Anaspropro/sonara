"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { PRODUCT_FINISHES } from "@/lib/constants";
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
        finish={PRODUCT_FINISHES[1]}
        className="h-full w-full"
        label="Loading 3D SONARA ONE close-up"
      />
    ),
  }
);

const HeadphonesModel = dynamic(
  () => import("@/components/three/HeadphonesModel").then((m) => m.HeadphonesModel),
  { ssr: false }
);

export function Introduction() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;
      registerGsapPlugins();

      gsap.from("[data-intro-reveal]", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="product"
      ref={sectionRef}
      className="section-auto-vis border-t border-border bg-surface py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <div data-intro-reveal>
            <SectionLabel index="01" category="Product Introduction" />
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-text sm:text-5xl">
              Sound without boundaries.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
              Sound is not only something you hear; it is an architectural space
              you enter. SONARA ONE pairs machined aluminium acoustics with
              head-tracked spatial rendering and adaptive isolation.
            </p>
          </div>

          <div data-intro-reveal className="mt-10 grid gap-6 sm:grid-cols-1">
            <FeatureCallout
              title="Spatial Hi-Fi Audio"
              description="Multi-dimensional soundstage that preserves instrument placement and tonal depth."
            />
            <FeatureCallout
              title="Adaptive Noise Cancellation"
              description="Six-microphone environmental sensing continuously balances isolation and clarity."
            />
            <FeatureCallout
              title="Precision Acoustics"
              description="Zero-resonance aluminium chambers engineered for effortless, fatigue-free listening."
            />
          </div>
        </div>

        <div className="relative h-[320px] w-full sm:h-[420px] lg:col-span-6">
          <SceneCanvas
            finish={PRODUCT_FINISHES[1]}
            cameraPosition={[1.6, 0.2, 3.4]}
            fov={34}
            className="h-full w-full"
            ariaLabel="Close-up 3D profile of SONARA ONE acoustic housing"
          >
            <HeadphonesModel
              finish={PRODUCT_FINISHES[1]}
              floatEnabled={!reducedMotion}
              pointerParallax={false}
              baseRotationY={0.72}
              scale={1.15}
            />
          </SceneCanvas>
        </div>
      </div>
    </section>
  );
}
