"use client";

import { Environment, Lightformer } from "@react-three/drei";

interface LightingRigProps {
  accentColor?: string;
}

export function LightingRig({ accentColor = "#477DFF" }: LightingRigProps) {
  return (
    <>
      <ambientLight intensity={0.35} color="#dce6ff" />

      {/* Key light: crisp cool top-right */}
      <directionalLight
        position={[4, 5, 4]}
        intensity={1.7}
        color="#f4f7ff"
      />

      {/* Fill light: preserves detail in dark Obsidian materials */}
      <directionalLight
        position={[-4, 1.5, 3]}
        intensity={0.85}
        color="#b8c9ee"
      />

      {/* Rim light: restrained electric-blue edge separation */}
      <spotLight
        position={[-3.5, 3.5, -4]}
        intensity={2.4}
        angle={0.55}
        penumbra={0.8}
        color={accentColor}
      />

      {/* Procedural studio environment (no external HDR fetch) */}
      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 4, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#f4f6fa"
            scale={[8, 2, 1]}
            position={[0, 4, 2]}
          />
          <Lightformer
            form="rect"
            intensity={1.4}
            color="#9eb8ff"
            scale={[5, 5, 1]}
            position={[-5, 1, 2]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="ring"
            intensity={1.8}
            color={accentColor}
            scale={3.5}
            position={[4, -1, -3]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={0.7}
            color="#2a3346"
            scale={[10, 4, 1]}
            position={[0, -4, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          />
        </group>
      </Environment>
    </>
  );
}
