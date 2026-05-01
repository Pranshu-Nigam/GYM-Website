"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, Suspense, useMemo } from "react";
import * as THREE from "three";
import { 
  PresentationControls, 
  Environment,
  ContactShadows,
  PerspectiveCamera,
  MeshDistortMaterial,
  Float,
  Sparkles
} from "@react-three/drei";
import { EffectComposer, Bloom, Noise, Vignette, ChromaticAberration } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";

function AbstractForm() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.05;
    meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} scale={1.6}>
        <torusKnotGeometry args={[1, 0.35, 300, 40]} />
        <MeshDistortMaterial
          color="#ffffff"
          speed={3}
          distort={0.4}
          radius={1}
          metalness={1}
          roughness={0.05}
          emissive="#111111"
          envMapIntensity={2.5}
        />
      </mesh>
    </Float>
  );
}

function Particles() {
  return (
    <Sparkles 
      count={100} 
      scale={10} 
      size={2} 
      speed={0.5} 
      opacity={0.2} 
      color="#3b82f6" 
    />
  );
}

export default function Beautiful3D() {
  return (
    <div className="absolute inset-0 z-0 bg-[#050505]">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={45} />
        
        <color attach="background" args={["#050505"]} />
        <fog attach="fog" args={["#050505", 5, 20]} />
        
        <ambientLight intensity={0.2} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={3} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={1.5} color="#3b82f6" />
        <rectAreaLight
          width={15}
          height={15}
          intensity={8}
          position={[0, 10, -10]}
          rotation={[-Math.PI / 2, 0, 0]}
        />

        <Suspense fallback={null}>
          <PresentationControls
            global
            config={{ mass: 2, tension: 500 }}
            snap={{ mass: 4, tension: 1500 }}
            rotation={[0, 0.3, 0]}
            polar={[-Math.PI / 3, Math.PI / 3]}
            azimuth={[-Math.PI / 1.4, Math.PI / 1.4]}
          >
            <AbstractForm />
            <Particles />
          </PresentationControls>
          
          <Environment preset="night" />
          <ContactShadows 
            position={[0, -2.8, 0]} 
            opacity={0.5} 
            scale={20} 
            blur={3} 
            far={5} 
          />
        </Suspense>

        <EffectComposer disableNormalPass>
          <Bloom 
            luminanceThreshold={0.9} 
            mipmapBlur 
            intensity={2} 
            radius={0.5} 
          />
          <Noise opacity={0.05} blendFunction={BlendFunction.OVERLAY} />
          <Vignette eskil={false} offset={0.1} darkness={1.2} />
          <ChromaticAberration 
            blendFunction={BlendFunction.NORMAL} 
            offset={new THREE.Vector2(0.0015, 0.0015)} 
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
