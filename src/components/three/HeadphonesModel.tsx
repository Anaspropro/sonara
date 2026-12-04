"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { PRODUCT_FINISHES } from "@/lib/constants";
import { useSceneInteraction } from "@/components/three/SceneCanvas";
import type { ProductFinish } from "@/types/product";

export const HEADPHONE_MESH_NAMES = [
  "Headband",
  "HeadbandPad",
  "LeftYoke",
  "RightYoke",
  "LeftEarCup",
  "RightEarCup",
  "LeftDriver",
  "RightDriver",
  "LeftElectronics",
  "RightElectronics",
  "LeftCushion",
  "RightCushion",
  "LeftAccentRing",
  "RightAccentRing",
] as const;

interface HeadphonesModelProps {
  finish?: ProductFinish;
  explodedProgress?: number;
  floatEnabled?: boolean;
  pointerParallax?: boolean;
  baseRotationY?: number;
  scale?: number;
}

export function HeadphonesModel({
  finish = PRODUCT_FINISHES[0],
  explodedProgress = 0,
  floatEnabled = true,
  pointerParallax = true,
  baseRotationY = -0.35,
  scale = 1,
}: HeadphonesModelProps) {
  const interaction = useSceneInteraction();
  const rootRef = useRef<THREE.Group>(null);
  const headbandGroupRef = useRef<THREE.Group>(null);
  const leftCupRef = useRef<THREE.Group>(null);
  const rightCupRef = useRef<THREE.Group>(null);
  const leftDriverRef = useRef<THREE.Group>(null);
  const rightDriverRef = useRef<THREE.Group>(null);
  const leftElectronicsRef = useRef<THREE.Group>(null);
  const rightElectronicsRef = useRef<THREE.Group>(null);
  const leftCushionRef = useRef<THREE.Group>(null);
  const rightCushionRef = useRef<THREE.Group>(null);
  const leftRingMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const rightRingMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const shellColor = useMemo(() => new THREE.Color(finish.shellHex), [finish.shellHex]);
  const yokeColor = useMemo(() => new THREE.Color(finish.yokeHex), [finish.yokeHex]);
  const cushionColor = useMemo(
    () => new THREE.Color(finish.cushionHex),
    [finish.cushionHex]
  );
  const accentColor = useMemo(
    () => new THREE.Color(finish.accentHex),
    [finish.accentHex]
  );

  const headbandGeom = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.02, 0.25, 0),
      new THREE.Vector3(-0.88, 1.05, 0),
      new THREE.Vector3(0, 1.38, 0),
      new THREE.Vector3(0.88, 1.05, 0),
      new THREE.Vector3(1.02, 0.25, 0),
    ]);
    return new THREE.TubeGeometry(curve, 48, 0.085, 20, false);
  }, []);

  const padGeom = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.72, 1.08, 0),
      new THREE.Vector3(0, 1.31, 0),
      new THREE.Vector3(0.72, 1.08, 0),
    ]);
    return new THREE.TubeGeometry(curve, 32, 0.068, 16, false);
  }, []);

  useFrame((state, delta) => {
    const root = rootRef.current;
    if (!root) return;

    const elapsed = state.clock.elapsedTime;
    const clampedDelta = Math.min(delta, 0.05);
    const dragX = interaction ? interaction.rotationRef.current.x : 0;
    const dragY = interaction ? interaction.rotationRef.current.y : 0;

    // Acoustic click-pulse glow on accent rings
    const nowSec = performance.now() / 1000;
    const timeSincePulse = interaction
      ? nowSec - interaction.pulseTimeRef.current
      : 10;
    const pulseBoost =
      timeSincePulse >= 0 && timeSincePulse < 0.7
        ? Math.sin((1 - timeSincePulse / 0.7) * Math.PI) * 1.8
        : 0;

    if (leftRingMatRef.current && rightRingMatRef.current) {
      const targetEmissive = 0.65 + pulseBoost;
      leftRingMatRef.current.emissiveIntensity = targetEmissive;
      rightRingMatRef.current.emissiveIntensity = targetEmissive;
    }

    if (floatEnabled) {
      root.position.y = THREE.MathUtils.lerp(
        root.position.y,
        Math.sin(elapsed * 1.15) * 0.06,
        clampedDelta * 4
      );
      const targetRotY =
        baseRotationY +
        dragY +
        Math.sin(elapsed * 0.45) * 0.1 +
        (pointerParallax ? state.pointer.x * 0.14 : 0);
      const targetRotX =
        0.05 + dragX + (pointerParallax ? -state.pointer.y * 0.08 : 0);

      root.rotation.y = THREE.MathUtils.lerp(
        root.rotation.y,
        targetRotY,
        clampedDelta * 7
      );
      root.rotation.x = THREE.MathUtils.lerp(
        root.rotation.x,
        targetRotX,
        clampedDelta * 7
      );
    } else {
      root.position.y = 0;
      root.rotation.y = THREE.MathUtils.lerp(
        root.rotation.y,
        baseRotationY + dragY,
        clampedDelta * 9
      );
      root.rotation.x = THREE.MathUtils.lerp(
        root.rotation.x,
        0.05 + dragX,
        clampedDelta * 9
      );
    }

    // Exploded view offsets along local axes
    const e = THREE.MathUtils.clamp(explodedProgress, 0, 1);

    if (headbandGroupRef.current) {
      headbandGroupRef.current.position.y = THREE.MathUtils.lerp(
        headbandGroupRef.current.position.y,
        e * 0.36,
        clampedDelta * 8
      );
    }
    if (leftCupRef.current && rightCupRef.current) {
      leftCupRef.current.position.x = THREE.MathUtils.lerp(
        leftCupRef.current.position.x,
        -1.02 - e * 0.58,
        clampedDelta * 8
      );
      rightCupRef.current.position.x = THREE.MathUtils.lerp(
        rightCupRef.current.position.x,
        1.02 + e * 0.58,
        clampedDelta * 8
      );
    }
    if (leftElectronicsRef.current && rightElectronicsRef.current) {
      leftElectronicsRef.current.position.x = THREE.MathUtils.lerp(
        leftElectronicsRef.current.position.x,
        -0.94 - e * 0.32,
        clampedDelta * 8
      );
      rightElectronicsRef.current.position.x = THREE.MathUtils.lerp(
        rightElectronicsRef.current.position.x,
        0.94 + e * 0.32,
        clampedDelta * 8
      );
    }
    if (leftDriverRef.current && rightDriverRef.current) {
      leftDriverRef.current.position.x = THREE.MathUtils.lerp(
        leftDriverRef.current.position.x,
        -0.86 - e * 0.1,
        clampedDelta * 8
      );
      rightDriverRef.current.position.x = THREE.MathUtils.lerp(
        rightDriverRef.current.position.x,
        0.86 + e * 0.1,
        clampedDelta * 8
      );
    }
    if (leftCushionRef.current && rightCushionRef.current) {
      leftCushionRef.current.position.x = THREE.MathUtils.lerp(
        leftCushionRef.current.position.x,
        -0.74 + e * 0.14,
        clampedDelta * 8
      );
      rightCushionRef.current.position.x = THREE.MathUtils.lerp(
        rightCushionRef.current.position.x,
        0.74 - e * 0.14,
        clampedDelta * 8
      );
    }
  });

  return (
    <group ref={rootRef} scale={scale} rotation={[0.05, baseRotationY, 0]}>
      {/* Headband & Pad */}
      <group ref={headbandGroupRef}>
        <mesh name="Headband" geometry={headbandGeom}>
          <meshStandardMaterial
            color={yokeColor}
            metalness={finish.metalness}
            roughness={finish.roughness}
          />
        </mesh>
        <mesh name="HeadbandPad" geometry={padGeom}>
          <meshStandardMaterial
            color={cushionColor}
            metalness={0.08}
            roughness={0.82}
          />
        </mesh>
        <mesh name="LeftYoke" position={[-1.02, 0.04, 0]} rotation={[0, 0, 0.08]}>
          <cylinderGeometry args={[0.045, 0.045, 0.48, 20]} />
          <meshStandardMaterial
            color={yokeColor}
            metalness={finish.metalness}
            roughness={finish.roughness * 0.85}
          />
        </mesh>
        <mesh name="RightYoke" position={[1.02, 0.04, 0]} rotation={[0, 0, -0.08]}>
          <cylinderGeometry args={[0.045, 0.045, 0.48, 20]} />
          <meshStandardMaterial
            color={yokeColor}
            metalness={finish.metalness}
            roughness={finish.roughness * 0.85}
          />
        </mesh>
      </group>

      {/* Left Ear Cup Assembly */}
      <group ref={leftCupRef} position={[-1.02, -0.34, 0]}>
        <mesh name="LeftEarCup" rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.48, 0.54, 0.24, 48]} />
          <meshStandardMaterial
            color={shellColor}
            metalness={finish.metalness}
            roughness={finish.roughness}
          />
        </mesh>
        <mesh
          name="LeftAccentRing"
          position={[-0.125, 0, 0]}
          rotation={[0, Math.PI / 2, 0]}
        >
          <torusGeometry args={[0.31, 0.014, 16, 48]} />
          <meshStandardMaterial
            ref={leftRingMatRef}
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={0.65}
            metalness={0.4}
            roughness={0.25}
          />
        </mesh>
      </group>

      {/* Left Spatial DSP Electronics */}
      <group ref={leftElectronicsRef} position={[-0.94, -0.34, 0]}>
        <mesh name="LeftElectronics" rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.34, 0.34, 0.05, 36]} />
          <meshStandardMaterial
            color="#1a2436"
            metalness={0.65}
            roughness={0.35}
          />
        </mesh>
      </group>

      {/* Left 40mm Planar Driver */}
      <group ref={leftDriverRef} position={[-0.86, -0.34, 0]}>
        <mesh name="LeftDriver" rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.37, 0.31, 0.06, 36]} />
          <meshStandardMaterial
            color="#8ea4cf"
            metalness={0.9}
            roughness={0.22}
          />
        </mesh>
      </group>

      {/* Left Memory-Foam Cushion */}
      <group ref={leftCushionRef} position={[-0.74, -0.34, 0]}>
        <mesh name="LeftCushion" rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.4, 0.135, 24, 48]} />
          <meshStandardMaterial
            color={cushionColor}
            metalness={0.05}
            roughness={0.86}
          />
        </mesh>
      </group>

      {/* Right Ear Cup Assembly */}
      <group ref={rightCupRef} position={[1.02, -0.34, 0]}>
        <mesh name="RightEarCup" rotation={[0, 0, -Math.PI / 2]}>
          <cylinderGeometry args={[0.48, 0.54, 0.24, 48]} />
          <meshStandardMaterial
            color={shellColor}
            metalness={finish.metalness}
            roughness={finish.roughness}
          />
        </mesh>
        <mesh
          name="RightAccentRing"
          position={[0.125, 0, 0]}
          rotation={[0, Math.PI / 2, 0]}
        >
          <torusGeometry args={[0.31, 0.014, 16, 48]} />
          <meshStandardMaterial
            ref={rightRingMatRef}
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={0.65}
            metalness={0.4}
            roughness={0.25}
          />
        </mesh>
      </group>

      {/* Right Spatial DSP Electronics */}
      <group ref={rightElectronicsRef} position={[0.94, -0.34, 0]}>
        <mesh name="RightElectronics" rotation={[0, 0, -Math.PI / 2]}>
          <cylinderGeometry args={[0.34, 0.34, 0.05, 36]} />
          <meshStandardMaterial
            color="#1a2436"
            metalness={0.65}
            roughness={0.35}
          />
        </mesh>
      </group>

      {/* Right 40mm Planar Driver */}
      <group ref={rightDriverRef} position={[0.86, -0.34, 0]}>
        <mesh name="RightDriver" rotation={[0, 0, -Math.PI / 2]}>
          <cylinderGeometry args={[0.37, 0.31, 0.06, 36]} />
          <meshStandardMaterial
            color="#8ea4cf"
            metalness={0.9}
            roughness={0.22}
          />
        </mesh>
      </group>

      {/* Right Memory-Foam Cushion */}
      <group ref={rightCushionRef} position={[0.74, -0.34, 0]}>
        <mesh name="RightCushion" rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.4, 0.135, 24, 48]} />
          <meshStandardMaterial
            color={cushionColor}
            metalness={0.05}
            roughness={0.86}
          />
        </mesh>
      </group>
    </group>
  );
}
