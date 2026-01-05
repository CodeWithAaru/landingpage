'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, Float } from '@react-three/drei';
import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as THREE from 'three';

const partners = [
  { name: 'Alea', logo: '/partners/alea.webp' },
  { name: 'Approvely', logo: '/partners/approvely.svg' },
  { name: 'AWS', logo: '/partners/aws.png' },
  { name: 'Chargebacks911', logo: '/partners/chargebacks911.svg' },
  { name: 'Customer.io', logo: '/partners/customerio.svg' },
  { name: 'Finix', logo: '/partners/Finix.png' },
  { name: 'GeoComply', logo: '/partners/geocomply.png' },
  { name: 'Hacksaw', logo: '/partners/hacksaw.png' },
  { name: 'Iconic21', logo: '/partners/iconic21.svg' },
  { name: 'Intercom', logo: '/partners/intercom.jpg' },
  { name: 'Justtai', logo: '/partners/justtai.svg' },
  { name: 'Paysafe', logo: '/partners/logo-paysafe.svg' },
  { name: 'Optimove', logo: '/partners/optimove.png' },
  { name: 'Pragmatic Play', logo: '/partners/pragmatic play.png' },
  { name: 'Scaleo', logo: '/partners/scaleo.svg' },
  { name: 'SEON', logo: '/partners/seon-full-1.svg' },
  { name: 'Shufti Pro', logo: '/partners/Shufti pro.webp' },
  { name: 'Signature Payments', logo: '/partners/signature-payments-logo_main.svg' },
  { name: 'Smartico', logo: '/partners/smartico-logo.webp' },
  { name: 'Sumsub', logo: '/partners/sumsub.png' },
  { name: 'Worldpay', logo: '/partners/Worldpay_logo_c_rgb.svg' },
  { name: 'Xtremepush', logo: '/partners/xtremepush-logo-website.svg' },
  { name: 'Zocket', logo: '/partners/zocket.svg' },
];

// Avoid self-referential `typeof partners` in prop types (keeps TS happy if we re-enable strict checks)
const PARTNERS = partners;

// 3D Partner Logo in Circle
function PartnerLogo3D({ 
  position, 
  logo, 
  name, 
  index, 
  total 
}: { 
  position: [number, number, number]; 
  logo: string; 
  name: string; 
  index: number; 
  total: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    loader.load(
      logo,
      (loadedTexture) => {
        loadedTexture.flipY = false;
        setTexture(loadedTexture);
      },
      undefined,
      (error) => {
        console.warn(`Failed to load texture for ${name}:`, error);
      }
    );
  }, [logo, name]);

  useFrame((state) => {
    if (meshRef.current) {
      // Floating animation with wave pattern
      const waveOffset = Math.sin(state.clock.elapsedTime * 2 + index * 0.5) * 0.5;
      meshRef.current.position.y = position[1] + waveOffset;
      
      // Subtle scale pulse instead of rotation
      const pulse = Math.sin(state.clock.elapsedTime * 3 + index) * 0.1;
      meshRef.current.scale.x = 1 + pulse;
      meshRef.current.scale.z = 1 + pulse;
      
      // Hover scale with smooth interpolation
      const targetScale = hovered ? 1.4 : 1;
      meshRef.current.scale.y = THREE.MathUtils.lerp(meshRef.current.scale.y, targetScale, 0.1);
    }
  });

  return (
    <group position={position}>
      <Float speed={1.5} rotationIntensity={0} floatIntensity={0.8}>
        <mesh
          ref={meshRef}
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[2.5, 2.5, 0.3]} />
          <meshStandardMaterial
            map={texture || undefined}
            metalness={0.9}
            roughness={0.1}
            emissive={hovered ? new THREE.Color(0x485bff) : new THREE.Color(0x15f5ba)}
            emissiveIntensity={hovered ? 0.8 : 0.2}
            transparent
            opacity={texture ? 1 : 0.7}
          />
        </mesh>
        
        {/* Glow effect on hover */}
        {hovered && (
          <mesh position={[0, 0, 0.2]}>
            <sphereGeometry args={[1.5, 16, 16]} />
            <meshStandardMaterial
              color="#485BFF"
              emissive="#485BFF"
              emissiveIntensity={0.5}
              transparent
              opacity={0.3}
            />
          </mesh>
        )}
      </Float>
    </group>
  );
}

// Rotating Circle Container
function RotatingCircle({ partners }: { partners: typeof PARTNERS }) {
  const groupRef = useRef<THREE.Group>(null);
  const rotationSpeed = 0.005; // Slower rotation

  useFrame((state) => {
    if (groupRef.current) {
      // Slower, more subtle rotation with easing
      groupRef.current.rotation.y += rotationSpeed * Math.sin(state.clock.elapsedTime * 0.5) * 0.5 + rotationSpeed;
    }
  });

  const radius = 10;
  const angleStep = (Math.PI * 2) / partners.length;

  return (
    <group ref={groupRef}>
      {/* Central glowing orb with pulsing animation */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshStandardMaterial
          color="#485BFF"
          emissive="#485BFF"
          emissiveIntensity={0.6}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
      
      {/* Outer glow ring */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2, 0.1, 16, 100]} />
        <meshStandardMaterial
          color="#15F5BA"
          emissive="#15F5BA"
          emissiveIntensity={0.8}
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Partner logos arranged in circle */}
      {partners.map((partner, i) => {
        const angle = i * angleStep;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const y = Math.sin(angle * 2) * 2; // Wave pattern

        return (
          <PartnerLogo3D
            key={partner.name}
            position={[x, y, z]}
            logo={partner.logo}
            name={partner.name}
            index={i}
            total={partners.length}
          />
        );
      })}

      {/* Connecting lines */}
      {partners.map((_, i) => {
        const angle1 = i * angleStep;
        const angle2 = ((i + 1) % partners.length) * angleStep;
        const x1 = Math.cos(angle1) * radius;
        const z1 = Math.sin(angle1) * radius;
        const y1 = Math.sin(angle1 * 2) * 2;
        const x2 = Math.cos(angle2) * radius;
        const z2 = Math.sin(angle2) * radius;
        const y2 = Math.sin(angle2 * 2) * 2;

        return (
          <line key={i}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                count={2}
                array={new Float32Array([x1, y1, z1, x2, y2, z2])}
                itemSize={3}
              />
            </bufferGeometry>
            <lineBasicMaterial color="#485BFF" opacity={0.28} transparent />
          </line>
        );
      })}

      {/* Orbital rings */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[radius - 0.5, radius + 0.5, 64]} />
        <meshStandardMaterial
          color="#15F5BA"
          emissive="#15F5BA"
          emissiveIntensity={0.2}
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

// Main 3D Scene
function Partners3DScene() {
  return (
    <Canvas
      style={{ width: '100%', height: '100%' }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
      camera={{ position: [0, 0, 20], fov: 50 }}
    >
      <PerspectiveCamera makeDefault position={[0, 0, 20]} fov={50} />
      
      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#485BFF" />
      <pointLight position={[-10, -10, -10]} intensity={0.8} color="#15F5BA" />
      <directionalLight position={[0, 10, 0]} intensity={0.5} />
      
      {/* Rotating partners */}
      <RotatingCircle partners={PARTNERS} />
      
      {/* Enhanced particle field with animation */}
      {Array.from({ length: 100 }).map((_, i) => {
        const angle = (i / 100) * Math.PI * 2;
        const radius = 15 + Math.sin(i) * 3;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const y = (Math.random() - 0.5) * 10;
        
        return (
          <mesh
            key={i}
            position={[x, y, z]}
          >
            <sphereGeometry args={[0.15, 8, 8]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#485BFF' : '#15F5BA'}
              emissive={i % 2 === 0 ? '#485BFF' : '#15F5BA'}
              emissiveIntensity={0.6}
              transparent
              opacity={0.7}
            />
          </mesh>
        );
      })}
      
      {/* Energy beams connecting to center */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const x = Math.cos(angle) * 12;
        const z = Math.sin(angle) * 12;
        
        return (
          <mesh key={`beam-${i}`} position={[x, 0, z]}>
            <cylinderGeometry args={[0.05, 0.05, 12, 8]} />
            <meshStandardMaterial
              color="#485BFF"
              emissive="#485BFF"
              emissiveIntensity={0.3}
              transparent
              opacity={0.2}
            />
          </mesh>
        );
      })}
    </Canvas>
  );
}

export default function RotatingPartners() {
  return (
    <section className="py-20 sm:py-32 lg:py-40 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.2 }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <motion.span
            initial={{ opacity: 1, scale: 1 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-lg glass text-xs font-black text-gray-900 uppercase tracking-widest bg-white/90 mb-6"
          >
            <span className="w-2 h-2 sm:w-3 sm:h-3 bg-brand-green-500 rounded-full animate-pulse" />
            INTEGRATIONS
          </motion.span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl heading-display font-black mb-4 sm:mb-6 leading-tight">
            Stay Connected With Your <span className="text-gradient">Favorite Apps</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto font-medium">
            Integrate GammaSweep with the tools your team already uses.
          </p>
        </motion.div>

        <div className="w-full h-[400px] sm:h-[500px] lg:h-[600px] relative">
          <Partners3DScene />
        </div>
      </div>
    </section>
  );
}

