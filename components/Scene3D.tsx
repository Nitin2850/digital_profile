"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Sphere, Torus, Float, Stars } from "@react-three/drei";
import * as THREE from "three";

function CinematicOrb() {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.08;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    meshRef.current.position.z = Math.sin(state.clock.elapsedTime * 0.4) * 0.2;
  });
  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.4}>
      <Sphere ref={meshRef} args={[1.1, 64, 64]}>
        <MeshDistortMaterial
          color="#b8956f"
          attach="material"
          distort={0.3}
          speed={1.5}
          roughness={0.3}
          metalness={0.7}
          emissive="#6b5a47"
          emissiveIntensity={0.2}
        />
      </Sphere>
    </Float>
  );
}

function Ring1() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.z = state.clock.elapsedTime * 0.3;
  });
  return (
    <Float speed={0.8} floatIntensity={0.3}>
      <Torus ref={ref} args={[2.3, 0.08, 16, 100]}>
        <meshStandardMaterial
          color="#8b7355"
          emissive="#6b5a47"
          emissiveIntensity={0.3}
          transparent
          opacity={0.5}
        />
      </Torus>
    </Float>
  );
}

function Ring2() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.25) * 0.5;
    ref.current.rotation.z = -state.clock.elapsedTime * 0.2;
  });
  return (
    <Float speed={1} floatIntensity={0.2}>
      <Torus ref={ref} args={[3, 0.05, 16, 100]}>
        <meshStandardMaterial
          color="#6b5a47"
          emissive="#5a4a3a"
          emissiveIntensity={0.2}
          transparent
          opacity={0.4}
        />
      </Torus>
    </Float>
  );
}

function CinematicParticles() {
  const count = 100;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 18;
    }
    return pos;
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.06} color="#8b7355" transparent opacity={0.4} sizeAttenuation />
    </points>
  );
}

export default function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6.5], fov: 60 }}
      style={{ position: "absolute", inset: 0 }}
      dpr={[1, 2]}
    >
      <ambientLight intensity={0.15} />
      <pointLight position={[8, 8, 8]} intensity={1} color="#b8956f" />
      <pointLight position={[-8, -6, -8]} intensity={0.6} color="#6b5a47" />
      <Stars radius={120} depth={80} count={1000} factor={2} fade speed={0.2} />
      <CinematicOrb />
      <Ring1 />
      <Ring2 />
      <CinematicParticles />
    </Canvas>
  );
}
