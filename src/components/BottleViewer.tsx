'use client';

import { Canvas, useLoader } from '@react-three/fiber';
import { OrbitControls, Stage, Environment, Float, ContactShadows } from '@react-three/drei';
import { useDesignStore } from '@/lib/store';
import * as THREE from 'three';
import { Suspense } from 'react';

// Bisleri-style ribbed bottle shape
const BisleriShape = () => {
  const points = [];
  // Bottom
  points.push(new THREE.Vector2(0, 0));
  points.push(new THREE.Vector2(0.85, 0));
  points.push(new THREE.Vector2(0.85, 0.5));
  
  // Ribbed Body
  for (let i = 0; i <= 20; i++) {
    const y = 0.5 + (i / 20) * 1.8;
    // Create ribs using sine wave
    const rib = Math.sin(i * 2.5) * 0.03; 
    const x = 0.85 + rib;
    points.push(new THREE.Vector2(x, y));
  }
  
  // Shoulder
  points.push(new THREE.Vector2(0.85, 2.3));
  points.push(new THREE.Vector2(0.3, 2.6));
  
  // Neck
  points.push(new THREE.Vector2(0.3, 2.9));
  return points;
};

function BottleModel() {
  const { baseColor, textureUrl } = useDesignStore();
  
  // Load texture if available, otherwise null
  const texture = useLoader(THREE.TextureLoader, textureUrl || 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7');

  if (texture) {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.center.set(0.5, 0.5);
    // Adjust repeat to make the label sit in the middle if needed
    // texture.repeat.set(1, 1); 
  }

  const points = BisleriShape();

  return (
    <group position={[0, -1.5, 0]}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        {/* Main Plastic Bottle */}
        <mesh castShadow receiveShadow>
          <latheGeometry args={[points, 64]} />
          <meshPhysicalMaterial 
            color={baseColor || '#a5f3fc'}
            transmission={0.9} // High transparency
            opacity={1}
            metalness={0.1}
            roughness={0.05}
            ior={1.5}
            thickness={0.05}
            clearcoat={1}
            transparent={true}
            side={THREE.DoubleSide}
            envMapIntensity={2}
          />
        </mesh>

        {/* Water Liquid (Inner) */}
        <mesh position={[0, 1.1, 0]}>
          {/* Slightly smaller radius than bottle */}
          <cylinderGeometry args={[0.78, 0.78, 2.0, 32]} />
          <meshPhysicalMaterial 
            color="#06b6d4" // Cyan/Water blue
            transmission={0.4}
            opacity={0.6}
            metalness={0.0}
            roughness={0.1}
            ior={1.33} // Water IOR
            transparent={true}
          />
        </mesh>

        {/* Label / Wrapper Layer */}
        {/* We use a slightly larger cylinder for the wrapper to sit on top of the ribs */}
        {textureUrl && (
          <mesh position={[0, 1.25, 0]}>
            <cylinderGeometry args={[0.88, 0.88, 1.0, 64, 1, true]} />
            <meshStandardMaterial 
              map={texture} 
              transparent={true} 
              side={THREE.DoubleSide}
              alphaTest={0.5}
            />
          </mesh>
        )}

        {/* Cap */}
        <mesh position={[0, 2.95, 0]} castShadow>
          <cylinderGeometry args={[0.33, 0.33, 0.3, 32]} />
          <meshStandardMaterial color="#0284c7" roughness={0.4} />
        </mesh>
        
        {/* Cap Ring */}
        <mesh position={[0, 2.75, 0]}>
          <torusGeometry args={[0.33, 0.02, 16, 32]} />
          <meshStandardMaterial color="#0284c7" />
        </mesh>
      </Float>
    </group>
  );
}

export default function BottleViewer() {
  return (
    <div className="w-full h-full min-h-[500px] relative">
      <Canvas 
        shadows 
        dpr={[1, 2]} 
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ preserveDrawingBuffer: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <Environment preset="studio" />
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
          
          <Stage environment="city" intensity={0.6} adjustCamera={false}>
            <BottleModel />
          </Stage>
          
          <ContactShadows position={[0, -2.5, 0]} opacity={0.4} scale={10} blur={2.5} far={4} />
          <OrbitControls makeDefault autoRotate autoRotateSpeed={2} enableZoom={false} />
        </Suspense>
      </Canvas>
    </div>
  );
}
