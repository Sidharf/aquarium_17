"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { FILTER_STATE } from "@/data/mock";

interface TankFilterProps {
  position: [number, number, number];
}

export function TankFilter({ position }: TankFilterProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [isOn, setIsOn] = useState(FILTER_STATE.initialOn);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.05;
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      onClick={() => setIsOn(!isOn)}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Metal filter body - cylindrical */}
      <mesh castShadow>
        <cylinderGeometry args={[0.4, 0.5, 1.2, 16]} />
        <meshStandardMaterial
          color="#708090"
          metalness={0.8}
          roughness={0.2}
          emissive={isOn ? "#4CD3A1" : "#333"}
          emissiveIntensity={isOn ? 0.1 : 0}
        />
      </mesh>
      {/* Top switch - clickable part sticking out */}
      <mesh position={[0, 0.8, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.18, 0.3, 12]} />
        <meshStandardMaterial
          color={isOn ? "#4CD3A1" : "#666"}
          metalness={0.6}
          roughness={0.3}
        />
      </mesh>
      {/* Switch indicator */}
      <mesh position={[0, 1, 0]} castShadow>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshStandardMaterial
          color={isOn ? "#4CD3A1" : "#444"}
          emissive={isOn ? "#4CD3A1" : "#222"}
          emissiveIntensity={isOn ? 0.5 : 0}
        />
      </mesh>
      {/* Filter intake tubes */}
      <mesh position={[-0.2, -0.3, 0.2]} castShadow>
        <cylinderGeometry args={[0.08, 0.1, 0.4, 8]} />
        <meshStandardMaterial color="#5a6a7a" metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh position={[0.2, -0.3, 0.2]} castShadow>
        <cylinderGeometry args={[0.08, 0.1, 0.4, 8]} />
        <meshStandardMaterial color="#5a6a7a" metalness={0.7} roughness={0.25} />
      </mesh>
    </group>
  );
}
