import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Float, ContactShadows, Environment } from '@react-three/drei';

export default function PhoneModel() {
  const group = useRef();
  const screenRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (group.current) {
      group.current.rotation.y = Math.sin(t / 2) * 0.3;
      group.current.rotation.x = Math.cos(t / 2) * 0.1;
    }
    if (screenRef.current) {
      screenRef.current.emissiveIntensity = 0.5 + Math.sin(t * 2) * 0.2;
    }
  });

  return (
    <group ref={group} dispose={null}>
      <Float
        speed={2} 
        rotationIntensity={0.5} 
        floatIntensity={2}
        floatingRange={[-0.1, 0.1]}
      >
        {/* Phone Body */}
        <RoundedBox args={[2.2, 4.5, 0.3]} radius={0.15} smoothness={4} castShadow>
          <meshStandardMaterial color="#111827" metalness={0.9} roughness={0.1} />
        </RoundedBox>

        {/* Screen */}
        <RoundedBox args={[2.0, 4.3, 0.31]} radius={0.1} smoothness={4} position={[0, 0, 0.01]}>
          <meshStandardMaterial 
            ref={screenRef}
            color="#0F172A" 
            emissive="#0044ff" 
            emissiveIntensity={0.5}
            roughness={0.2}
            metalness={0.8}
          />
        </RoundedBox>

        {/* Camera Bump */}
        <RoundedBox args={[0.8, 0.8, 0.35]} radius={0.1} smoothness={4} position={[-0.5, 1.5, -0.05]}>
          <meshStandardMaterial color="#000000" metalness={1} roughness={0.1} />
        </RoundedBox>
        
        {/* Lenses */}
        <mesh position={[-0.5, 1.65, -0.23]}>
          <cylinderGeometry args={[0.2, 0.2, 0.05, 32]} />
          <meshStandardMaterial color="#222" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[-0.5, 1.35, -0.23]}>
          <cylinderGeometry args={[0.2, 0.2, 0.05, 32]} />
          <meshStandardMaterial color="#222" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[-0.2, 1.5, -0.23]}>
          <cylinderGeometry args={[0.15, 0.15, 0.05, 32]} />
          <meshStandardMaterial color="#222" metalness={0.9} roughness={0.1} />
        </mesh>
      </Float>

      <ContactShadows position={[0, -3, 0]} opacity={0.6} scale={10} blur={2} far={4} />
      <Environment preset="city" />
      
      {/* Decorative floating rings */}
      <Float speed={1.5} rotationIntensity={1} floatIntensity={1}>
        <mesh position={[2, 0, -2]} rotation={[Math.PI/4, Math.PI/4, 0]}>
          <torusGeometry args={[1.5, 0.02, 16, 100]} />
          <meshStandardMaterial color="#F59E0B" emissive="#F59E0B" emissiveIntensity={0.5} transparent opacity={0.5} />
        </mesh>
      </Float>
      <Float speed={2} rotationIntensity={2} floatIntensity={1.5}>
        <mesh position={[-2, -1, -1]} rotation={[Math.PI/2, Math.PI/4, 0]}>
          <torusGeometry args={[1, 0.01, 16, 100]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.5} transparent opacity={0.3} />
        </mesh>
      </Float>
    </group>
  );
}
