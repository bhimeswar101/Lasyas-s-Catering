"use client";

import React, { useRef, useState, useEffect, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";

// Individual Dish Component for Interactive Highlights
interface DishProps {
  position: [number, number, number];
  name: string;
  description: string;
  onHover: (name: string | null, desc: string | null) => void;
  children: React.ReactNode;
}

function InteractiveDish({ position, name, description, onHover, children }: DishProps) {
  const [hovered, setHovered] = useState(false);
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle floating animation for hovered dish
      const t = state.clock.getElapsedTime();
      meshRef.current.position.y = position[1] + (hovered ? Math.sin(t * 5) * 0.05 + 0.05 : 0);
      
      // Gentle scale animation on hover
      const targetScale = hovered ? 1.15 : 1.0;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });

  return (
    <group
      ref={meshRef}
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        onHover(name, description);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        onHover(null, null);
        document.body.style.cursor = "default";
      }}
    >
      {children}
      {/* Selection Glow Indicator */}
      {hovered && (
        <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.3, 0.35, 32]} />
          <meshBasicMaterial color="#d4af37" side={THREE.DoubleSide} opacity={0.6} transparent />
        </mesh>
      )}
    </group>
  );
}

// Deterministic pseudo-random helper to keep renders pure and satisfy react-hooks/purity
function getDeterministicRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

// Aroma Steam Particles rising from the dishes
function AromaParticles({ count = 80 }) {
  const pointsRef = useRef<THREE.Points>(null);
  const tempPositions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (getDeterministicRandom(i * 12.9898) - 0.5) * 2.5;
      pos[i * 3 + 1] = getDeterministicRandom(i * 78.233) * 2;
      pos[i * 3 + 2] = (getDeterministicRandom(i * 45.164) - 0.5) * 2.5;
    }
    return pos;
  }, [count]);

  const velocities = useMemo(() => {
    const vels = [];
    for (let i = 0; i < count; i++) {
      vels.push(0.005 + getDeterministicRandom(i * 93.284) * 0.01);
    }
    return vels;
  }, [count]);

  useFrame((state) => {
    if (pointsRef.current) {
      const geo = pointsRef.current.geometry;
      const posAttr = geo.getAttribute("position") as THREE.BufferAttribute;
      
      for (let i = 0; i < count; i++) {
        let y = posAttr.getY(i);
        y += velocities[i];
        if (y > 2) {
          y = 0.05; // Reset at table level
          posAttr.setX(i, (Math.random() - 0.5) * 2);
          posAttr.setZ(i, (Math.random() - 0.5) * 2);
        }
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;
      
      // Rotate the particles slowly
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[tempPositions, 3]}
          count={count}
          array={tempPositions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#d4af37"
        size={0.03}
        transparent
        opacity={0.4}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// The Dining Table Scene Logic
function TableScene({ onHoverDish }: { onHoverDish: (name: string | null, desc: string | null) => void }) {
  const sceneGroup = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      mouse.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame((state) => {
    if (sceneGroup.current) {
      // Cinematic auto-rotation
      const time = state.clock.getElapsedTime();
      const baseRotationY = time * 0.08;
      
      // Smooth mouse-follow parallax rotation
      const targetRotationX = mouse.current.y * 0.15 + 0.45; // Fixed camera incline angle
      const targetRotationY = baseRotationY + mouse.current.x * 0.25;

      sceneGroup.current.rotation.x = THREE.MathUtils.lerp(sceneGroup.current.rotation.x, targetRotationX, 0.05);
      sceneGroup.current.rotation.y = THREE.MathUtils.lerp(sceneGroup.current.rotation.y, targetRotationY, 0.05);
      
      // Subtle floating height effect
      sceneGroup.current.position.y = Math.sin(time * 0.8) * 0.08 - 0.3;
    }
  });

  return (
    <group ref={sceneGroup} position={[0, -0.3, 0]}>
      {/* 1. Main Luxury Banqueting Table */}
      <mesh receiveShadow position={[0, -0.1, 0]}>
        <cylinderGeometry args={[2.5, 2.6, 0.15, 64]} />
        <meshStandardMaterial
          color="#1b1b1d"
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
      
      {/* Table Gold Border Inlay */}
      <mesh position={[0, -0.02, 0]}>
        <cylinderGeometry args={[2.52, 2.52, 0.03, 64, 1, true]} />
        <meshStandardMaterial
          color="#d4af37"
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      {/* 2. Traditional Marigold Flower Garland (Central Ring) */}
      <group position={[0, 0, 0]}>
        {Array.from({ length: 32 }).map((_, i) => {
          const angle = (i / 32) * Math.PI * 2;
          const radius = 0.8;
          const isOrange = i % 2 === 0;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * radius, 0.02, Math.sin(angle) * radius]}
              castShadow
            >
              <sphereGeometry args={[0.08, 12, 12]} />
              <meshStandardMaterial
                color={isOrange ? "#ff8c00" : "#ffd700"}
                roughness={0.8}
              />
            </mesh>
          );
        })}
      </group>

      {/* 3. Central Traditional Brass Samay (Lamp) */}
      <group position={[0, 0.05, 0]}>
        {/* Base */}
        <mesh castShadow position={[0, 0, 0]}>
          <cylinderGeometry args={[0.25, 0.3, 0.05, 32]} />
          <meshStandardMaterial color="#c5a880" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Stem */}
        <mesh castShadow position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.04, 0.07, 0.6, 16]} />
          <meshStandardMaterial color="#c5a880" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Oil Dish */}
        <mesh castShadow position={[0, 0.6, 0]}>
          <cylinderGeometry args={[0.28, 0.2, 0.08, 32]} />
          <meshStandardMaterial color="#c5a880" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Flame Glow */}
        <mesh position={[0, 0.68, 0]}>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshBasicMaterial color="#ffeedd" />
        </mesh>
        {/* Point light representing the actual fire */}
        <pointLight position={[0, 0.7, 0]} intensity={2.5} distance={3} color="#ffd700" />
      </group>

      {/* 4. Banana Leaf Platings on Table Perimeter */}
      {Array.from({ length: 6 }).map((_, idx) => {
        const angle = (idx / 6) * Math.PI * 2;
        const radius = 1.7;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        
        return (
          <group key={idx} position={[x, 0.01, z]} rotation={[0, -angle - Math.PI / 2, 0]}>
            {/* Banana Leaf Base */}
            <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[1.0, 0.7]} />
              <meshStandardMaterial
                color="#1e5e3a"
                roughness={0.6}
                metalness={0.1}
                side={THREE.DoubleSide}
              />
            </mesh>
            {/* Leaf Border Rim (Gold accent frame) */}
            <mesh position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.5, 0.52, 4]} />
              <meshStandardMaterial color="#d4af37" roughness={0.2} metalness={0.8} />
            </mesh>
          </group>
        );
      })}

      {/* 5. Interactive Dishes (Masala Dosa, Idli, Vada, Biryani, Desserts) */}
      
      {/* Dish 1: Crispy Masala Dosa */}
      <InteractiveDish
        position={[1.5, 0.06, 0]}
        name="Crispy Masala Dosa"
        description="Golden crepe served with fresh coconut chutney and piping hot sambhar."
        onHover={onHoverDish}
      >
        {/* Dosa roll */}
        <mesh castShadow rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.12, 0.12, 0.8, 24]} />
          <meshStandardMaterial color="#c29146" roughness={0.5} />
        </mesh>
        {/* Chutney bowls */}
        <mesh castShadow position={[-0.2, 0.05, -0.2]}>
          <cylinderGeometry args={[0.07, 0.05, 0.06, 12]} />
          <meshStandardMaterial color="#c5a880" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[-0.2, 0.08, -0.2]}>
          <cylinderGeometry args={[0.065, 0.065, 0.01, 12]} />
          <meshStandardMaterial color="#f0f0e8" roughness={0.9} /> {/* Coconut Chutney */}
        </mesh>
      </InteractiveDish>

      {/* Dish 2: Steamed Idli Assembly */}
      <InteractiveDish
        position={[0.75, 0.06, 1.3]}
        name="Steamed Button Idlis"
        description="Soft, pillowy steamed rice cakes topped with gun powder and ghee."
        onHover={onHoverDish}
      >
        {/* Idli Plate */}
        <mesh castShadow>
          <cylinderGeometry args={[0.26, 0.28, 0.02, 24]} />
          <meshStandardMaterial color="#c5a880" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Idlis */}
        <mesh castShadow position={[-0.07, 0.03, -0.05]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#fcfcfc" roughness={0.9} />
        </mesh>
        <mesh castShadow position={[0.07, 0.03, -0.05]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#fcfcfc" roughness={0.9} />
        </mesh>
        <mesh castShadow position={[0, 0.03, 0.07]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#fcfcfc" roughness={0.9} />
        </mesh>
      </InteractiveDish>

      {/* Dish 3: Golden Medu Vadas */}
      <InteractiveDish
        position={[-0.75, 0.06, 1.3]}
        name="Medu Vada Platter"
        description="Deep-fried lentil donuts with a crunchy crust and fluffy center."
        onHover={onHoverDish}
      >
        {/* Vada Plate */}
        <mesh castShadow>
          <cylinderGeometry args={[0.25, 0.27, 0.02, 24]} />
          <meshStandardMaterial color="#c5a880" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Vadas (Torus) */}
        <mesh castShadow position={[-0.06, 0.04, -0.02]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.06, 0.03, 12, 24]} />
          <meshStandardMaterial color="#b67a32" roughness={0.5} />
        </mesh>
        <mesh castShadow position={[0.06, 0.04, 0.04]} rotation={[Math.PI / 2, 0.1, 0]}>
          <torusGeometry args={[0.06, 0.03, 12, 24]} />
          <meshStandardMaterial color="#b67a32" roughness={0.5} />
        </mesh>
      </InteractiveDish>

      {/* Dish 4: Hyderabadi Dum Biryani */}
      <InteractiveDish
        position={[-1.5, 0.06, 0]}
        name="Royal Dum Biryani"
        description="Long grain basmati rice layered with aromatic spices and saffron."
        onHover={onHoverDish}
      >
        {/* Large Clay Pot */}
        <mesh castShadow position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.3, 0.24, 0.12, 32]} />
          <meshStandardMaterial color="#8b5a2b" roughness={0.8} />
        </mesh>
        {/* Biryani Pile */}
        <mesh position={[0, 0.11, 0]}>
          <sphereGeometry args={[0.28, 16, 16]} />
          <meshStandardMaterial color="#ffd379" roughness={0.9} />
        </mesh>
        {/* Mint leaf on top */}
        <mesh position={[0, 0.38, 0]} scale={[0.04, 0.01, 0.08]}>
          <sphereGeometry args={[1, 8, 8]} />
          <meshStandardMaterial color="#2d6a4f" />
        </mesh>
      </InteractiveDish>

      {/* Dish 5: Traditional Sweets */}
      <InteractiveDish
        position={[-0.75, 0.06, -1.3]}
        name="Elaneer Payasam"
        description="Sweetened tender coconut cream infused with cardamom."
        onHover={onHoverDish}
      >
        {/* Bowl */}
        <mesh castShadow>
          <cylinderGeometry args={[0.2, 0.15, 0.1, 24]} />
          <meshStandardMaterial color="#c5a880" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Content */}
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.19, 0.19, 0.01, 24]} />
          <meshStandardMaterial color="#f5e1c8" roughness={0.2} />
        </mesh>
      </InteractiveDish>

      {/* Dish 6: Andhra Spicy Chicken */}
      <InteractiveDish
        position={[0.75, 0.06, -1.3]}
        name="Andhra Kodi Vepudu"
        description="Fiery dry chicken fry cooked in fresh ground spices and curry leaves."
        onHover={onHoverDish}
      >
        {/* Plate */}
        <mesh castShadow>
          <cylinderGeometry args={[0.24, 0.26, 0.02, 24]} />
          <meshStandardMaterial color="#c5a880" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Meat Pieces */}
        <mesh castShadow position={[-0.05, 0.03, -0.05]}>
          <dodecahedronGeometry args={[0.05]} />
          <meshStandardMaterial color="#5c1d11" roughness={0.7} />
        </mesh>
        <mesh castShadow position={[0.05, 0.03, -0.02]}>
          <dodecahedronGeometry args={[0.06]} />
          <meshStandardMaterial color="#6e2214" roughness={0.7} />
        </mesh>
        <mesh castShadow position={[0.01, 0.03, 0.06]}>
          <dodecahedronGeometry args={[0.05]} />
          <meshStandardMaterial color="#5c1d11" roughness={0.7} />
        </mesh>
      </InteractiveDish>

      {/* 6. Aroma Steam Effect */}
      <AromaParticles count={60} />
    </group>
  );
}

// Parent Three.js Container wrapping the R3F Canvas
export default function ThreeBanquet() {
  const [activeDish, setActiveDish] = useState<{ name: string; desc: string } | null>(null);

  const handleHoverDish = (name: string | null, desc: string | null) => {
    if (name && desc) {
      setActiveDish({ name, desc });
    } else {
      setActiveDish(null);
    }
  };

  return (
    <div className="relative w-full h-full min-h-[500px] lg:min-h-[650px] flex items-center justify-center select-none">
      {/* Three.js Canvas */}
      <Canvas shadows gl={{ antialias: true }}>
        <PerspectiveCamera makeDefault position={[0, 2.2, 4.4]} fov={55} />
        
        {/* High-End Studio Lighting setup */}
        <ambientLight intensity={0.4} color="#ffd1a9" />
        
        {/* Warm keylight representing chandelier or overhead warm lighting */}
        <directionalLight
          position={[5, 8, 3]}
          intensity={1.8}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-bias={-0.001}
          color="#ffeedd"
        />
        
        {/* Soft fill light */}
        <directionalLight position={[-5, 3, -2]} intensity={0.5} color="#c5d8f0" />
        
        {/* Warm floor bounce glow */}
        <pointLight position={[0, -2, 0]} intensity={0.8} distance={6} color="#d4af37" />

        {/* The Table */}
        <TableScene onHoverDish={handleHoverDish} />
      </Canvas>

      {/* Dynamic 3D UI Overlay showing active dish detail */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm text-center transition-all duration-500 ease-out z-10">
        <div
          className={`glassmorphism-card px-5 py-4 rounded-xl text-center backdrop-blur-md transform transition-all duration-500 ${
            activeDish
              ? "opacity-100 translate-y-0 scale-100 pointer-events-auto border-gold-accent/40"
              : "opacity-0 translate-y-4 scale-95 pointer-events-none"
          }`}
        >
          <span className="text-[10px] tracking-[0.2em] font-sans text-gold-accent uppercase font-bold mb-1 block">
            Banquet Menu Highlight
          </span>
          <h4 className="text-lg font-serif font-bold text-gold-50 mb-1">
            {activeDish?.name}
          </h4>
          <p className="text-xs font-sans text-gold-200/90 leading-relaxed">
            {activeDish?.desc}
          </p>
        </div>
        
        {/* Helper guide visible when no dish is hovered */}
        {!activeDish && (
          <div className="text-[11px] font-sans text-gold-200/60 uppercase tracking-widest animate-pulse pointer-events-none bg-obsidian-900/60 py-1.5 px-3 rounded-full inline-block backdrop-blur-sm">
            Hover over dishes to explore
          </div>
        )}
      </div>
    </div>
  );
}
