"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";

interface ShipwreckProps {
  position: [number, number, number];
}

export function Shipwreck({ position }: ShipwreckProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.02;
    }
  });

  return (
    <group ref={groupRef} position={position} rotation={[0, Math.PI / 4, 0]}>
      {/* Hull - broken ship body */}
      <mesh castShadow position={[0, 0.3, 0]}>
        <boxGeometry args={[1.2, 0.5, 0.6]} />
        <meshStandardMaterial
          color="#8B4513"
          roughness={0.8}
          metalness={0.2}
        />
      </mesh>
      {/* Stern - tilted broken part */}
      <mesh castShadow position={[0.4, 0.5, 0]} rotation={[0.3, 0, 0]}>
        <boxGeometry args={[0.4, 0.3, 0.5]} />
        <meshStandardMaterial
          color="#654321"
          roughness={0.85}
          metalness={0.15}
        />
      </mesh>
      {/* Mast base */}
      <mesh castShadow position={[-0.2, 0.6, 0]}>
        <cylinderGeometry args={[0.05, 0.08, 0.4, 8]} />
        <meshStandardMaterial color="#5D4E37" roughness={0.9} />
      </mesh>
      {/* "seabench" lettering on side - black */}
      <Text
        position={[0, 0.35, 0.36]}
        rotation={[0, 0, 0]}
        fontSize={0.12}
        color="#000000"
        anchorX="center"
        anchorY="middle"
      >
        seabench
      </Text>
      {/* Barnacles/rust spots */}
      <mesh castShadow position={[-0.3, 0.1, 0.2]}>
        <sphereGeometry args={[0.08, 6, 6]} />
        <meshStandardMaterial color="#4a4a4a" roughness={0.9} />
      </mesh>
      <mesh castShadow position={[0.2, 0.15, -0.1]}>
        <sphereGeometry args={[0.06, 6, 6]} />
        <meshStandardMaterial color="#3d3d3d" roughness={0.9} />
      </mesh>
    </group>
  );
}
