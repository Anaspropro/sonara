"use client";

import { useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import type { ProductFinish } from "@/types/product";
import { PRODUCT_FINISHES } from "@/lib/constants";
import { soundEngine } from "@/lib/audio/soundEngine";

interface StaticHeadphonesPosterProps {
  finish?: ProductFinish;
  exploded?: boolean;
  className?: string;
  label?: string;
  interactive?: boolean;
}

export function StaticHeadphonesPoster({
  finish = PRODUCT_FINISHES[0],
  exploded = false,
  className = "",
  label = "SONARA ONE wireless spatial-audio headphones",
  interactive = true,
}: StaticHeadphonesPosterProps) {
  const offset = exploded ? 26 : 0;
  const [rot, setRot] = useState({ x: 0, y: 0 });
  const [chimeActive, setChimeActive] = useState(false);
  const dragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    moved: false,
  });

  const triggerChime = (clientX?: number, el?: HTMLDivElement) => {
    let pan = 0;
    if (clientX !== undefined && el) {
      const rect = el.getBoundingClientRect();
      pan = ((clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    }
    soundEngine.playMusicPhrase(pan);
    setChimeActive(true);
    window.setTimeout(() => setChimeActive(false), 500);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || (e.target as HTMLElement).closest("button")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    if (e.pointerType === "touch") {
      soundEngine.playMusicPhrase(0);
    }
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active) return;
    const dx = e.clientX - d.lastX;
    const dy = e.clientY - d.lastY;
    d.lastX = e.clientX;
    d.lastY = e.clientY;
    if (Math.hypot(e.clientX - d.startX, e.clientY - d.startY) > 5) {
      d.moved = true;
    }
    setRot((prev) => ({
      x: prev.x - dy * 0.55,
      y: prev.y + dx * 0.55,
    }));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.active) return;
    d.active = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (!d.moved) {
      triggerChime(e.clientX, e.currentTarget);
    }
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerEnter={(e) => {
        if (interactive && e.pointerType === "mouse") {
          soundEngine.startHoverMusic();
        }
      }}
      onPointerLeave={(e) => {
        if (interactive && e.pointerType === "mouse") {
          soundEngine.stopHoverMusic();
        }
      }}
      className={`relative flex touch-none select-none items-center justify-center ${
        interactive ? "cursor-grab active:cursor-grabbing" : ""
      } ${className}`}
    >
      <div
        style={{
          transform: `perspective(900px) rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
          transformStyle: "preserve-3d",
        }}
        className="flex h-full w-full items-center justify-center transition-transform duration-75 ease-out"
      >
        <svg
          viewBox="0 0 440 420"
          role="img"
          aria-label={label}
          className="h-full w-full max-w-[420px] drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)]"
        >
          <defs>
            <radialGradient id={`poster-glow-${finish.id}`} cx="50%" cy="48%" r="50%">
              <stop offset="0%" stopColor={finish.accentHex} stopOpacity={chimeActive ? "0.42" : "0.22"} />
              <stop offset="65%" stopColor={finish.accentHex} stopOpacity="0.04" />
              <stop offset="100%" stopColor="#08090D" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`shell-grad-${finish.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={finish.yokeHex} />
              <stop offset="55%" stopColor={finish.shellHex} />
              <stop offset="100%" stopColor="#0B0D13" />
            </linearGradient>
          </defs>

          <circle cx="220" cy="215" r="185" fill={`url(#poster-glow-${finish.id})`} />

          {/* Headband */}
          <path
            d="M 102 225 C 102 104, 338 104, 338 225"
            fill="none"
            stroke={finish.yokeHex}
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M 116 205 C 116 122, 324 122, 324 205"
            fill="none"
            stroke={finish.cushionHex}
            strokeWidth="9"
            strokeLinecap="round"
          />

          {/* Yoke arms */}
          <path
            d="M 102 222 L 108 265"
            stroke={finish.yokeHex}
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M 338 222 L 332 265"
            stroke={finish.yokeHex}
            strokeWidth="8"
            strokeLinecap="round"
          />

          {/* Left Ear Assembly */}
          <g transform={`translate(${-offset}, 0)`}>
            <rect
              x="76"
              y="224"
              width="42"
              height="104"
              rx="21"
              fill={`url(#shell-grad-${finish.id})`}
              stroke="#2D3545"
              strokeWidth="1.5"
            />
            <rect
              x="114"
              y="220"
              width="24"
              height="112"
              rx="12"
              fill={finish.cushionHex}
              stroke="#252B36"
              strokeWidth="1"
            />
            <circle
              cx="94"
              cy="276"
              r="12"
              fill="none"
              stroke={finish.accentHex}
              strokeWidth={chimeActive ? "2.8" : "1.75"}
              strokeOpacity="0.9"
            />
          </g>

          {/* Right Ear Assembly */}
          <g transform={`translate(${offset}, 0)`}>
            <rect
              x="322"
              y="224"
              width="42"
              height="104"
              rx="21"
              fill={`url(#shell-grad-${finish.id})`}
              stroke="#2D3545"
              strokeWidth="1.5"
            />
            <rect
              x="302"
              y="220"
              width="24"
              height="112"
              rx="12"
              fill={finish.cushionHex}
              stroke="#252B36"
              strokeWidth="1"
            />
            <circle
              cx="346"
              cy="276"
              r="12"
              fill="none"
              stroke={finish.accentHex}
              strokeWidth={chimeActive ? "2.8" : "1.75"}
              strokeOpacity="0.9"
            />
          </g>

          {exploded && (
            <g stroke={finish.accentHex} strokeOpacity="0.5" strokeDasharray="4 4">
              <line x1="124" y1="276" x2="152" y2="276" />
              <line x1="288" y1="276" x2="316" y2="276" />
              <circle cx="158" cy="276" r="16" fill="#1A202B" strokeDasharray="none" />
              <circle cx="282" cy="276" r="16" fill="#1A202B" strokeDasharray="none" />
            </g>
          )}
        </svg>
      </div>

      {interactive && (rot.x !== 0 || rot.y !== 0) && (
        <div className="pointer-events-none absolute right-3 bottom-3 flex items-center justify-end">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setRot({ x: 0, y: 0 });
              soundEngine.playUiTick();
            }}
            aria-label="Reset rotation"
            className="pointer-events-auto inline-flex min-h-8 items-center gap-1.5 rounded-full border border-border bg-void/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-text backdrop-blur-md transition-colors hover:border-electric hover:text-electric"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      )}
    </div>
  );
}
