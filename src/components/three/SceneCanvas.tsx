"use client";

import React, {
  Component,
  createContext,
  Suspense,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Canvas } from "@react-three/fiber";
import { RotateCcw } from "lucide-react";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { LightingRig } from "@/components/three/LightingRig";
import { StaticHeadphonesPoster } from "@/components/ui/StaticHeadphonesPoster";
import { soundEngine } from "@/lib/audio/soundEngine";
import type { ProductFinish } from "@/types/product";

interface SceneInteractionContextValue {
  rotationRef: React.MutableRefObject<{ x: number; y: number }>;
  pulseTimeRef: React.MutableRefObject<number>;
}

const SceneInteractionContext = createContext<SceneInteractionContextValue | null>(
  null
);

export function useSceneInteraction() {
  return useContext(SceneInteractionContext);
}

interface ErrorBoundaryProps {
  fallback: React.ReactNode;
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface SceneCanvasProps {
  children: React.ReactNode;
  finish?: ProductFinish;
  exploded?: boolean;
  cameraPosition?: [number, number, number];
  fov?: number;
  className?: string;
  ariaLabel?: string;
  accentColor?: string;
  showControlsHint?: boolean;
}

export function SceneCanvas({
  children,
  finish,
  exploded = false,
  cameraPosition = [0, 0.25, 4.6],
  fov = 38,
  className = "",
  ariaLabel = "Interactive 3D view of SONARA ONE headphones. Drag to rotate 360 degrees on X and Y axes, or click to play spatial chime.",
  accentColor,
  showControlsHint = true,
}: SceneCanvasProps) {
  const webglSupported = useWebGLSupport();
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const rotationRef = useRef({ x: 0, y: 0 });
  const pulseTimeRef = useRef(-10);
  const pointerStateRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    moved: false,
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin: "150px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const triggerChime = (clientX?: number) => {
    let pan = 0;
    if (clientX !== undefined && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      pan = ((clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    }
    soundEngine.playMusicPhrase(pan);
    pulseTimeRef.current = performance.now() / 1000;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    if (e.pointerType === "touch") {
      soundEngine.playMusicPhrase(0);
    }
    pointerStateRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      moved: false,
    };
    setIsDragging(true);
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") {
      soundEngine.startHoverMusic();
    }
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") {
      soundEngine.stopHoverMusic();
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const ps = pointerStateRef.current;
    if (!ps.active) return;

    const dx = e.clientX - ps.lastX;
    const dy = e.clientY - ps.lastY;
    ps.lastX = e.clientX;
    ps.lastY = e.clientY;

    if (Math.hypot(e.clientX - ps.startX, e.clientY - ps.startY) > 5) {
      ps.moved = true;
      setHasInteracted(true);
    }

    // Full 360-degree continuous rotation on both X (pitch) and Y (yaw) axes
    rotationRef.current.y += dx * 0.011;
    rotationRef.current.x += dy * 0.011;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const ps = pointerStateRef.current;
    if (!ps.active) return;
    ps.active = false;
    setIsDragging(false);

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (!ps.moved) {
      triggerChime(e.clientX);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = 0.22;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      rotationRef.current.y -= step;
      setHasInteracted(true);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      rotationRef.current.y += step;
      setHasInteracted(true);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      rotationRef.current.x -= step;
      setHasInteracted(true);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      rotationRef.current.x += step;
      setHasInteracted(true);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerChime();
    } else if (e.key === "r" || e.key === "R") {
      rotationRef.current = { x: 0, y: 0 };
      setHasInteracted(false);
    }
  };

  const handleReset = (e: React.MouseEvent) => {
    e.stopPropagation();
    rotationRef.current = { x: 0, y: 0 };
    setHasInteracted(false);
    soundEngine.playUiTick();
  };

  const fallback = (
    <StaticHeadphonesPoster
      finish={finish}
      exploded={exploded}
      className="h-full w-full"
      label={ariaLabel}
    />
  );

  if (!webglSupported) {
    return (
      <div ref={containerRef} className={`relative ${className}`}>
        {fallback}
      </div>
    );
  }

  return (
    <SceneInteractionContext.Provider value={{ rotationRef, pulseTimeRef }}>
      <div
        ref={containerRef}
        tabIndex={0}
        role="application"
        aria-label={ariaLabel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onKeyDown={handleKeyDown}
        className={`group relative touch-none select-none overflow-hidden transition-shadow duration-300 ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        } ${className}`}
      >
        <CanvasErrorBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <Canvas
              dpr={[1, 1.5]}
              frameloop={inView ? "always" : "demand"}
              camera={{ position: cameraPosition, fov }}
              gl={{
                antialias: true,
                alpha: true,
                powerPreference: "high-performance",
              }}
              className="h-full w-full"
            >
              <LightingRig accentColor={accentColor ?? finish?.accentHex} />
              {children}
            </Canvas>
          </Suspense>
        </CanvasErrorBoundary>

        {showControlsHint && hasInteracted && (
          <div className="pointer-events-none absolute right-3 bottom-3 flex items-center justify-end">
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset 3D rotation"
              className="pointer-events-auto inline-flex min-h-8 items-center gap-1.5 rounded-full border border-border bg-void/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-text backdrop-blur-md transition-colors hover:border-electric hover:text-electric"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        )}
      </div>
    </SceneInteractionContext.Provider>
  );
}
