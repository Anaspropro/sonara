"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useSceneInteraction } from "@/components/three/SceneCanvas";

interface AudioWavesProps {
  mode: "spatial" | "anc";
  ancActive?: boolean;
  reducedMotion?: boolean;
}

export function AudioWaves({
  mode,
  ancActive = false,
  reducedMotion = false,
}: AudioWavesProps) {
  const interaction = useSceneInteraction();
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRefs = useRef<(THREE.Mesh | null)[]>([]);
  const innerCoreRef = useRef<THREE.Mesh>(null);

  const ringRadii = useMemo(() => [0.85, 1.25, 1.65, 2.05, 2.45], []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const dragX = interaction ? interaction.rotationRef.current.x : 0;
    const dragY = interaction ? interaction.rotationRef.current.y : 0;

    const nowSec = performance.now() / 1000;
    const timeSincePulse = interaction
      ? nowSec - interaction.pulseTimeRef.current
      : 10;
    const pulseBoost =
      timeSincePulse >= 0 && timeSincePulse < 0.8
        ? Math.sin((1 - timeSincePulse / 0.8) * Math.PI) * 0.22
        : 0;

    if (groupRef.current) {
      if (!reducedMotion) {
        groupRef.current.rotation.y = THREE.MathUtils.lerp(
          groupRef.current.rotation.y,
          0.2 + dragY + t * (mode === "spatial" ? 0.14 : 0.06),
          dt * 6
        );
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          0.55 + dragX + Math.sin(t * 0.4) * (mode === "spatial" ? 0.08 : 0.03),
          dt * 6
        );
      } else {
        groupRef.current.rotation.y = 0.2 + dragY;
        groupRef.current.rotation.x = 0.55 + dragX;
      }
    }

    outerRingRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const mat = mesh.material as THREE.MeshStandardMaterial;

      if (mode === "anc") {
        const targetScale = (ancActive ? 0.35 : 1 + idx * 0.02) + pulseBoost;
        const targetOpacity = ancActive ? 0.08 : 0.55 - idx * 0.08;
        mesh.scale.setScalar(
          THREE.MathUtils.lerp(mesh.scale.x, targetScale, dt * 4.5)
        );
        mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetOpacity, dt * 4.5);
      } else {
        const pulse =
          (reducedMotion ? 1 : 1 + Math.sin(t * 1.3 - idx * 0.6) * 0.04) +
          pulseBoost;
        mesh.scale.setScalar(pulse);
        mat.opacity = 0.62 - idx * 0.09;
      }
    });

    if (innerCoreRef.current) {
      const targetScale =
        (mode === "anc" && ancActive
          ? 1.12
          : reducedMotion
          ? 1
          : 1 + Math.sin(t * 1.8) * 0.05) + pulseBoost;
      innerCoreRef.current.scale.setScalar(
        THREE.MathUtils.lerp(innerCoreRef.current.scale.x, targetScale, dt * 5)
      );
    }
  });

  return (
    <group ref={groupRef} rotation={[0.55, 0.2, 0]}>
      <mesh ref={innerCoreRef}>
        <icosahedronGeometry args={[0.38, 2]} />
        <meshStandardMaterial
          color="#477DFF"
          emissive="#477DFF"
          emissiveIntensity={ancActive ? 1.1 : 0.65}
          wireframe
        />
      </mesh>

      {ringRadii.map((radius, idx) => (
        <mesh
          key={radius}
          ref={(el) => {
            outerRingRefs.current[idx] = el;
          }}
          rotation={[idx * 0.18, idx * 0.14, 0]}
        >
          <torusGeometry args={[radius, 0.014, 16, 72]} />
          <meshStandardMaterial
            color={idx === 0 ? "#7AA2FF" : "#477DFF"}
            emissive="#477DFF"
            emissiveIntensity={0.45}
            transparent
            opacity={0.55 - idx * 0.08}
          />
        </mesh>
      ))}
    </group>
  );
}
