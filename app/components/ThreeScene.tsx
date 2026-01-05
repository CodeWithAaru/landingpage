'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, MeshDistortMaterial, Float } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

// Animated 3D shape
function AnimatedShape({ position, color }: { position: [number, number, number]; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      // Floating animation only, no rotation
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.5;
      meshRef.current.position.x = position[0] + Math.cos(state.clock.elapsedTime * 1.5) * 0.3;
      // Subtle scale pulse
      const pulse = Math.sin(state.clock.elapsedTime * 3) * 0.1;
      meshRef.current.scale.setScalar(1 + pulse);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0} floatIntensity={2}>
      <mesh ref={meshRef} position={position}>
        <icosahedronGeometry args={[1, 0]} />
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.1}
          metalness={0.8}
        />
      </mesh>
    </Float>
  );
}

// 3D Chart Bars
function ChartBar({ position, height, color, delay = 0 }: {
  position: [number, number, number];
  height: number;
  color: string;
  delay?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const targetHeight = height + Math.sin(state.clock.elapsedTime * 2 + delay) * 0.1;
      meshRef.current.scale.y = targetHeight;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[0.8, height, 0.8]} />
      <meshStandardMaterial
        color={color}
        metalness={0.8}
        roughness={0.2}
        emissive={color}
        emissiveIntensity={0.3}
      />
    </mesh>
  );
}

// 3D Chart Component
export function ThreeChart({ data }: { data: { value: number; label: string }[] }) {
  const maxValue = Math.max(...data.map(d => d.value));
  
  return (
    <group>
      {data.map((item, i) => {
        const height = (item.value / maxValue) * 3;
        const x = (i - data.length / 2) * 1.5;
        const color = i % 2 === 0 ? '#485BFF' : '#15F5BA';
        
        return (
          <group key={i}>
            <ChartBar
              position={[x, height / 2, 0]}
              height={height}
              color={color}
              delay={i * 0.2}
            />
            <mesh position={[x, -0.5, 0]}>
              <boxGeometry args={[0.8, 0.1, 0.8]} />
              <meshStandardMaterial color="#e5e7eb" />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

// Main 3D Scene
export function ThreeScene({ children }: { children?: React.ReactNode }) {
  return (
    <Canvas
      style={{ width: '100%', height: '100%' }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
    >
      <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#15F5BA" />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      {children}
    </Canvas>
  );
}

// Floating particles
export function ParticleField({ count = 100 }: { count?: number }) {
  const particles = useRef<THREE.Points>(null);
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 20;
  }

  useFrame((state) => {
    if (particles.current) {
      particles.current.rotation.x = state.clock.elapsedTime * 0.1;
      particles.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <points ref={particles}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.1} color="#485BFF" transparent opacity={0.55} />
    </points>
  );
}

// Hero 3D Background
export function Hero3DBackground() {
  return (
    <ThreeScene>
      <AnimatedShape position={[-3, 0, 0]} color="#485BFF" />
      <AnimatedShape position={[3, 0, 0]} color="#15F5BA" />
      <AnimatedShape position={[0, 2, -2]} color="#485BFF" />
      <ParticleField count={150} />
    </ThreeScene>
  );
}

