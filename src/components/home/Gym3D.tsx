"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, Suspense } from "react";
import * as THREE from "three";
import { 
  PresentationControls, 
  Environment,
  ContactShadows,
  PerspectiveCamera,
  Float,
  MeshReflectorMaterial
} from "@react-three/drei";
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";

function Dumbbell() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
    groupRef.current.rotation.z = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.05;
  });

  return (
    <group ref={groupRef} scale={1.3} frustumCulled={false}>
      {/* Handle */}
      <mesh rotation={[0, 0, Math.PI / 2]} frustumCulled={false}>
        <cylinderGeometry args={[0.15, 0.15, 3, 32]} />
        <meshStandardMaterial color="#ffffff" metalness={1} roughness={0.05} envMapIntensity={3} />
      </mesh>

      {/* Plates - Left */}
      <group position={[-1.2, 0, 0]} rotation={[0, 0, Math.PI / 2]} frustumCulled={false}>
        <mesh position={[0, 0.2, 0]} frustumCulled={false}>
          <cylinderGeometry args={[0.8, 0.8, 0.4, 64]} />
          <meshStandardMaterial color="#333333" metalness={0.9} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.5, 0]} frustumCulled={false}>
          <cylinderGeometry args={[1, 1, 0.4, 64]} />
          <meshStandardMaterial color="#333333" metalness={0.9} roughness={0.3} />
        </mesh>
      </group>

      {/* Plates - Right */}
      <group position={[1.2, 0, 0]} rotation={[0, 0, Math.PI / 2]} frustumCulled={false}>
        <mesh position={[0, -0.2, 0]} frustumCulled={false}>
          <cylinderGeometry args={[0.8, 0.8, 0.4, 64]} />
          <meshStandardMaterial color="#333333" metalness={0.9} roughness={0.3} />
        </mesh>
        <mesh position={[0, -0.5, 0]} frustumCulled={false}>
          <cylinderGeometry args={[1, 1, 0.4, 64]} />
          <meshStandardMaterial color="#333333" metalness={0.9} roughness={0.3} />
        </mesh>
      </group>

      {/* Center Detail */}
      <mesh scale={1.2} frustumCulled={false}>
        <sphereGeometry args={[0.22, 32, 32]} />
        <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={15} />
      </mesh>
    </group>
  );
}

export default function Gym3D() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas 
        shadows 
        gl={{ shadowMapType: THREE.PCFShadowMap }}
        dpr={[1, 2]} 
        camera={{ position: [0, 0, 8], fov: 40, near: 0.1, far: 1000 }}
      >
        <fog attach="fog" args={["#050505", 5, 50]} />
        
        <ambientLight intensity={1.5} />
        <spotLight position={[15, 15, 15]} angle={0.2} penumbra={1} intensity={25} castShadow />
        <pointLight position={[-15, -15, -15]} intensity={15} color="#3b82f6" />
        <directionalLight position={[0, 10, 5]} intensity={2} />
        
        <Suspense fallback={null}>
          <PresentationControls
            global
            config={{ mass: 2, tension: 500 }}
            rotation={[0, 0, 0]}
            polar={[-Math.PI / 3, Math.PI / 3]}
            azimuth={[-Math.PI / 1.4, Math.PI / 1.4]}
          >
            <Dumbbell />
          </PresentationControls>
          
          <Environment preset="studio" />
          <ContactShadows 
            position={[0, -3.5, 0]} 
            opacity={0.5} 
            scale={20} 
            blur={3} 
            far={10} 
          />
        </Suspense>

        <EffectComposer disableNormalPass>
          <Bloom luminanceThreshold={0.5} mipmapBlur intensity={2} radius={0.5} />
          <Vignette eskil={false} offset={0.1} darkness={1.2} />
          <ChromaticAberration blendFunction={BlendFunction.NORMAL} offset={new THREE.Vector2(0.002, 0.002)} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
