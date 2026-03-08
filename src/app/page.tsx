"use client";

import dynamic from "next/dynamic";

const AquariumScene = dynamic(
  () =>
    import("@/components/aquarium/AquariumScene").then((mod) => ({
      default: mod.AquariumScene,
    })),
  { ssr: false }
);

export default function Home() {
  return (
    <main className="h-screen w-full">
      <AquariumScene />
    </main>
  );
}
