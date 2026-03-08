"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { FISH_CONFIG } from "@/data/mock";

interface OrangeFishProps {
  position: [number, number, number];
}

export function OrangeFish({ position }: OrangeFishProps) {
  const groupRef = useRef<THREE.Group>(null);
  const directionRef = useRef(new THREE.Vector3(0.5, -0.3, 0.5).normalize());
  const { speed, bodyColor, stripeColor } = FISH_CONFIG.clownfish;

  useFrame((state) => {
    if (!groupRef.current) return;

    groupRef.current.position.x += directionRef.current.x * speed;
    groupRef.current.position.y += directionRef.current.y * speed;
    groupRef.current.position.z += directionRef.current.z * speed;

    if (Math.random() < 0.008) {
      directionRef.current.set(
        (Math.random() - 0.5) * 2,
        (Math.random() - 0.5) * 2 - 0.3,
        (Math.random() - 0.5) * 2
      ).normalize();
    }

    const bounds = 2.5;
    if (groupRef.current.position.x > bounds) directionRef.current.x = -Math.abs(directionRef.current.x);
    if (groupRef.current.position.x < -bounds) directionRef.current.x = Math.abs(directionRef.current.x);
    if (groupRef.current.position.y < -bounds) directionRef.current.y = Math.abs(directionRef.current.y);
    if (groupRef.current.position.z > bounds) directionRef.current.z = -Math.abs(directionRef.current.z);
    if (groupRef.current.position.z < -bounds) directionRef.current.z = Math.abs(directionRef.current.z);

    groupRef.current.lookAt(
      groupRef.current.position.clone().add(directionRef.current)
    );
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Body - orange clownfish */}
      <mesh castShadow>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshStandardMaterial
          color={bodyColor}
          roughness={0.5}
          metalness={0}
        />
      </mesh>
      {/* White stripes */}
      <mesh position={[0.1, 0, 0]} castShadow>
        <torusGeometry args={[0.2, 0.03, 8, 16, Math.PI]} />
        <meshStandardMaterial color={stripeColor} />
      </mesh>
      <mesh position={[-0.1, 0, 0]} castShadow>
        <torusGeometry args={[0.2, 0.03, 8, 16, Math.PI]} />
        <meshStandardMaterial color={stripeColor} />
      </mesh>
      {/* Tail */}
      <mesh position={[-0.35, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <coneGeometry args={[0.12, 0.3, 8]} />
        <meshStandardMaterial color={bodyColor} />
      </mesh>
      {/* Dorsal fin */}
      <mesh position={[0, 0.3, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <coneGeometry args={[0.08, 0.2, 4]} />
        <meshStandardMaterial color={bodyColor} />
      </mesh>
    </group>
  );
}
