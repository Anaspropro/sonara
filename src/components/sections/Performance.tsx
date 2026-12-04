"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { PERFORMANCE_SPECS } from "@/lib/constants";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { registerGsapPlugins } from "@/lib/animations/registerPlugins";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Performance() {
  const sectionRef = useRef<HTMLElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !countRef.current) return;
      registerGsapPlugins();

      const counter = { value: 0 };
      gsap.to(counter, {
        value: 60,
        duration: 1.4,
        ease: "power2.out",
        snap: { value: 1 },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
        onUpdate: () => {
          if (countRef.current) {
            countRef.current.textContent = String(Math.round(counter.value));
          }
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      id="performance"
      ref={sectionRef}
      className="section-auto-vis border-t border-border bg-surface py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionLabel index="05" category="Performance & Specifications" />
            <div className="mt-6 flex items-baseline gap-4">
              <span
                ref={countRef}
                className="font-display text-7xl font-bold leading-none tracking-[-0.04em] text-text sm:text-9xl"
              >
                60
              </span>
              <span className="font-display text-2xl font-medium uppercase tracking-[0.14em] text-electric sm:text-4xl">
                Hours
              </span>
            </div>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
              Extended wireless endurance engineered for transcontinental
              travel and uninterrupted studio sessions.
            </p>
            <p className="mt-3 text-xs uppercase tracking-[0.14em] text-muted/75">
              Illustrative concept specifications
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-6">
            {PERFORMANCE_SPECS.map((spec) => (
              <div
                key={spec.label}
                className="rounded-xl border border-border bg-elevated/70 p-6"
              >
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                  {spec.label}
                </p>
                <p className="mt-2 font-display text-2xl font-semibold text-text">
                  {spec.value}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {spec.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
