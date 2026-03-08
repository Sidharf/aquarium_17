"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { PLANT_CONFIG } from "@/data/mock";

interface PlantProps {
  position: [number, number, number];
}

export function Plant({ position }: PlantProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [dragging, setDragging] = useState(false);
  const [swingPhase, setSwingPhase] = useState(0);
  const dragStartRef = useRef<THREE.Vector3>(new THREE.Vector3());
  const velocityRef = useRef(0);

  const { swaySpeed, leafCount } = PLANT_CONFIG;

  useFrame((state) => {
    if (!groupRef.current) return;

    if (dragging) return;

    if (swingPhase > 0) {
      const decay = 0.95;
      velocityRef.current *= decay;
      groupRef.current.rotation.z += velocityRef.current;
      if (Math.abs(velocityRef.current) < 0.001) setSwingPhase(0);
    } else {
      groupRef.current.rotation.z =
        Math.sin(state.clock.elapsedTime * swaySpeed) * 0.15;
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      onPointerDown={(e) => {
        setDragging(true);
        dragStartRef.current.copy(e.point);
      }}
      onPointerUp={(e) => {
        if (dragging) {
          setDragging(false);
          velocityRef.current = (e.point.x - dragStartRef.current.x) * 2;
          setSwingPhase(1);
        }
      }}
      onPointerMove={(e) => {
        if (dragging && groupRef.current) {
          groupRef.current.rotation.z += (e.point.x - dragStartRef.current.x) * 0.5;
          dragStartRef.current.copy(e.point);
        }
      }}
    >
      {/* Stem from pebbles */}
      <mesh castShadow position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.05, 0.08, 0.6, 8]} />
        <meshStandardMaterial color="#2d5a27" roughness={0.8} />
      </mesh>
      {/* Leaves - lush green */}
      {Array.from({ length: leafCount }).map((_, i) => (
        <mesh
          key={i}
          castShadow
          position={[
            Math.sin((i / leafCount) * Math.PI * 2) * 0.2,
            0.5 + (i / leafCount) * 0.4,
            Math.cos((i / leafCount) * Math.PI * 2) * 0.2,
          ]}
          rotation={[0, (i / leafCount) * Math.PI, 0]}
        >
          <sphereGeometry args={[0.15, 8, 8]} />
          <meshStandardMaterial
            color="#228B22"
            roughness={0.6}
            metalness={0}
          />
        </mesh>
      ))}
    </group>
  );
}
