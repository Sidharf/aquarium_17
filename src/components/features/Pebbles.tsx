"use client";

import { useRef } from "react";
import * as THREE from "three";
import { PEBBLES_CONFIG } from "@/data/mock";

interface PebblesProps {
  position: [number, number, number];
}

export function Pebbles({ position }: PebblesProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { count, color, spread } = PEBBLES_CONFIG;

  const pebbles = Array.from({ length: count }, (_, i) => ({
    pos: [
      (Math.random() - 0.5) * spread,
      Math.random() * 0.15,
      (Math.random() - 0.5) * spread,
    ] as [number, number, number],
    scale: 0.1 + Math.random() * 0.15,
    rot: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI] as [
      number,
      number,
      number
    ],
  }));

  return (
    <group ref={groupRef} position={position}>
      {pebbles.map((p, i) => (
        <mesh
          key={i}
          position={p.pos}
          rotation={p.rot}
          castShadow
          receiveShadow
        >
          <dodecahedronGeometry args={[p.scale, 0]} />
          <meshStandardMaterial
            color={color}
            roughness={0.9}
            metalness={0.05}
          />
        </mesh>
      ))}
    </group>
  );
}
