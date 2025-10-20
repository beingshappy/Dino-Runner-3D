import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface GroundProps {
  isDarkTheme: boolean;
}

export const Ground = ({ isDarkTheme }: GroundProps) => {
  const meshRef = useRef<THREE.Mesh>(null!);
  const offsetRef = useRef(0);

  useFrame((_, delta) => {
    if (meshRef.current) {
      offsetRef.current += delta * 2;
      if (meshRef.current.material instanceof THREE.MeshStandardMaterial) {
        if (meshRef.current.material.map) {
          meshRef.current.material.map.offset.x = -offsetRef.current;
        }
      }
    }
  });

  const texture = new THREE.Texture();
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = isDarkTheme ? '#2a2a3e' : '#d4a574';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 50; i++) {
    ctx.fillStyle = isDarkTheme ? '#3a3a4e' : '#c49563';
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const size = Math.random() * 20 + 5;
    ctx.fillRect(x, y, size, size);
  }

  texture.image = canvas;
  texture.needsUpdate = true;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(10, 10);

  return (
    <mesh
      ref={meshRef}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -0.5, 0]}
      receiveShadow
    >
      <planeGeometry args={[100, 20]} />
      <meshStandardMaterial map={texture} />
    </mesh>
  );
};
