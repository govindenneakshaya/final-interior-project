"use client";

import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere } from "@react-three/drei";

export default function Hero3D() {
  return (
    <div className="absolute inset-0 z-0 opacity-40 mix-blend-multiply">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[2, 5, 2]} intensity={2} />
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
          <Sphere args={[1.5, 64, 64]} position={[-2, 0, -2]}>
            <MeshDistortMaterial
              color="#D4AF37"
              attach="material"
              distort={0.4}
              speed={1.5}
              roughness={0.2}
              metalness={0.8}
            />
          </Sphere>
        </Float>
        <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
          <Sphere args={[1.2, 64, 64]} position={[2.5, 1, -3]}>
            <MeshDistortMaterial
              color="#f0ebe1"
              attach="material"
              distort={0.3}
              speed={2}
              roughness={0.5}
            />
          </Sphere>
        </Float>
      </Canvas>
    </div>
  );
}
