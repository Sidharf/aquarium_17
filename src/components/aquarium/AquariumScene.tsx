"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { TankFilter } from "@/components/features/TankFilter";
import { Waterline } from "@/components/features/Waterline";
import { BlueFish } from "@/components/features/BlueFish";
import { Shipwreck } from "@/components/features/Shipwreck";
import { OrangeFish } from "@/components/features/OrangeFish";
import { Plant } from "@/components/features/Plant";
import { Pebbles } from "@/components/features/Pebbles";
import { OrbitControls } from "@react-three/drei";
import { TANK_CONFIG } from "@/data/mock";

export function AquariumScene() {
  const { width, height, depth } = TANK_CONFIG;

  return (
    <div
      className="w-full bg-[#F7F9FB]"
      style={{ position: "fixed", inset: 0 }}
    >
      <Canvas
        style={{ display: "block" }}
        camera={{ position: [0, 0, 12], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={["#87CEEB"]} />
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-5, 5, 5]} intensity={0.5} />
        <Suspense fallback={null}>
          {/* Tank glass walls */}
          <TankWalls width={width} height={height} depth={depth} />
          {/* Features per spec layout */}
          <Waterline position={[0, height / 2 - 0.5, 0]} />
          <TankFilter position={[-width / 2 + 1.5, height / 2 - 1, -depth / 2 + 0.5]} />
          <BlueFish position={[0, 0, 0]} />
          <Shipwreck position={[-width / 2 + 2, -height / 2 + 1, -depth / 2 + 1]} />
          <OrangeFish position={[width / 2 - 1.5, -height / 2 + 1.2, depth / 2 - 1]} />
          <Plant position={[width / 2 - 0.8, -height / 2 + 0.8, depth / 2 - 0.5]} />
          <Pebbles position={[0, -height / 2, 0]} />
        </Suspense>
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          minDistance={8}
          maxDistance={25}
        />
      </Canvas>
    </div>
  );
}

function TankWalls({
  width,
  height,
  depth,
}: {
  width: number;
  height: number;
  depth: number;
}) {
  return (
    <group>
      {/* Floor - pebbles base */}
      <mesh
        position={[0, -height / 2, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[width + 0.2, depth + 0.2]} />
        <meshStandardMaterial color="#8B7355" transparent opacity={0.3} />
      </mesh>
      {/* Back wall - glass effect */}
      <mesh position={[0, 0, -depth / 2]} receiveShadow>
        <planeGeometry args={[width, height]} />
        <meshPhysicalMaterial
          color="#aaddff"
          transparent
          opacity={0.15}
          roughness={0}
          metalness={0}
        />
      </mesh>
      {/* Side walls - simplified glass */}
      <mesh position={[-width / 2, 0, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[depth, height]} />
        <meshPhysicalMaterial
          color="#aaddff"
          transparent
          opacity={0.12}
          roughness={0}
        />
      </mesh>
      <mesh position={[width / 2, 0, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[depth, height]} />
        <meshPhysicalMaterial
          color="#aaddff"
          transparent
          opacity={0.12}
          roughness={0}
        />
      </mesh>
    </group>
  );
}
