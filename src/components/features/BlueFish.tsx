"use client";

import { useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { FISH_CONFIG } from "@/data/mock";

interface BlueFishProps {
  position: [number, number, number];
}

export function BlueFish({ position }: BlueFishProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [wriggling, setWriggling] = useState(false);
  const wriggleEndRef = useRef(0);
  const directionRef = useRef(new THREE.Vector3(1, 0, 0));
  const { clock } = useThree();

  const { speed, wriggleDuration, bodyColor, finColor } = FISH_CONFIG.bluefish;

  useFrame((state) => {
    if (!groupRef.current) return;

    const now = state.clock.elapsedTime;

    if (wriggling && now > wriggleEndRef.current) {
      setWriggling(false);
    }

    if (wriggling) {
      groupRef.current.rotation.z = Math.sin(now * 15) * 0.5;
      groupRef.current.scale.setScalar(1 + Math.sin(now * 20) * 0.05);
    } else {
      groupRef.current.position.x += directionRef.current.x * speed;
      groupRef.current.position.y += directionRef.current.y * speed;
      groupRef.current.position.z += directionRef.current.z * speed;

      if (Math.random() < 0.01) {
        directionRef.current.set(
          (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 2
        ).normalize();
      }

      const bounds = 3;
      if (Math.abs(groupRef.current.position.x) > bounds)
        directionRef.current.x *= -1;
      if (Math.abs(groupRef.current.position.y) > bounds)
        directionRef.current.y *= -1;
      if (Math.abs(groupRef.current.position.z) > bounds)
        directionRef.current.z *= -1;

      groupRef.current.lookAt(
        groupRef.current.position.clone().add(directionRef.current)
      );
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      onClick={() => {
        setWriggling(true);
        wriggleEndRef.current = clock.getElapsedTime() + wriggleDuration;
      }}
    >
      {/* Body - dark blue */}
      <mesh castShadow>
        <sphereGeometry args={[0.35, 16, 16]} />
        <meshStandardMaterial
          color={bodyColor}
          roughness={0.4}
          metalness={0.1}
        />
      </mesh>
      {/* Tail - yellow */}
      <mesh position={[-0.5, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <coneGeometry args={[0.2, 0.4, 8]} />
        <meshStandardMaterial color={finColor} roughness={0.5} />
      </mesh>
      {/* Dorsal fin */}
      <mesh position={[0, 0.4, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <coneGeometry args={[0.1, 0.25, 4]} />
        <meshStandardMaterial color={finColor} roughness={0.5} />
      </mesh>
      {/* Eyes - widened when wriggling */}
      <mesh position={[0.25, 0.1, 0.28]} castShadow>
        <sphereGeometry args={[wriggling ? 0.08 : 0.05, 8, 8]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0.25, 0.1, -0.28]} castShadow>
        <sphereGeometry args={[wriggling ? 0.08 : 0.05, 8, 8]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}
