"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, Suspense } from "react";
import * as THREE from "three";
import { 
  PresentationControls, 
  Environment,
  ContactShadows,
  PerspectiveCamera,
  MeshDistortMaterial,
  MeshWobbleMaterial,
  Float
} from "@react-three/drei";
import { EffectComposer, Bloom, Noise, Vignette, ChromaticAberration } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";

function SculptedModel() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.1;
    meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.15;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} scale={1.8}>
        <icosahedronGeometry args={[1, 15]} />
        <MeshDistortMaterial
          color="#ffffff"
          speed={2}
          distort={0.4}
          radius={1}
          metalness={0.9}
          roughness={0.1}
          emissive="#000000"
          envMapIntensity={2}
        />
      </mesh>
    </Float>
  );
}

export default function GymModel() {
  return (
    <div className="absolute inset-0 z-0 bg-[#050505]">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
        
        <color attach="background" args={["#050505"]} />
        <fog attach="fog" args={["#050505", 5, 15]} />
        
        {/* Dramatic Lights */}
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#3b82f6" />
        <rectAreaLight
          width={10}
          height={10}
          intensity={5}
          position={[0, 5, -5]}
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
            <SculptedModel />
          </PresentationControls>
          
          <Environment preset="night" />
          <ContactShadows 
            position={[0, -2.5, 0]} 
            opacity={0.4} 
            scale={15} 
            blur={2.5} 
            far={4.5} 
          />
        </Suspense>

        <EffectComposer disableNormalPass>
          <Bloom 
            luminanceThreshold={0.8} 
            mipmapBlur 
            intensity={1.2} 
            radius={0.3} 
          />
          <Noise opacity={0.08} blendFunction={BlendFunction.OVERLAY} />
          <Vignette eskil={false} offset={0.1} darkness={1.1} />
          <ChromaticAberration 
            blendFunction={BlendFunction.NORMAL} 
            offset={new THREE.Vector2(0.001, 0.001)} 
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
