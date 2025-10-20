import { useRef, useEffect, forwardRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { GameState } from './DinoGame';

interface DinoProps {
  gameState: GameState;
  onJump: () => void;
  isDarkTheme: boolean;
}

export const Dino = forwardRef<THREE.Group, DinoProps>(
  ({ gameState, onJump, isDarkTheme }, ref) => {
    const velocityRef = useRef(0);
    const isGroundedRef = useRef(true);
    const isDuckingRef = useRef(false);
    const groupRef = useRef<THREE.Group>(null!);

    useEffect(() => {
      if (ref && typeof ref === 'object') {
        ref.current = groupRef.current;
      }
    }, [ref]);

    useEffect(() => {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (gameState !== 'playing') return;

        if ((e.code === 'Space' || e.code === 'ArrowUp') && isGroundedRef.current) {
          velocityRef.current = 12;
          isGroundedRef.current = false;
          onJump();
          e.preventDefault();
        }

        if (e.code === 'ArrowDown') {
          isDuckingRef.current = true;
          e.preventDefault();
        }
      };

      const handleKeyUp = (e: KeyboardEvent) => {
        if (e.code === 'ArrowDown') {
          isDuckingRef.current = false;
        }
      };

      window.addEventListener('keydown', handleKeyDown);
      window.addEventListener('keyup', handleKeyUp);

      return () => {
        window.removeEventListener('keydown', handleKeyDown);
        window.removeEventListener('keyup', handleKeyUp);
      };
    }, [gameState, onJump]);

    useFrame((_, delta) => {
      if (!groupRef.current || gameState !== 'playing') return;

      if (!isGroundedRef.current) {
        velocityRef.current -= 20 * delta;
        groupRef.current.position.y += velocityRef.current * delta;

        if (groupRef.current.position.y <= 0.5) {
          groupRef.current.position.y = 0.5;
          velocityRef.current = 0;
          isGroundedRef.current = true;
        }
      }

      const targetScaleY = isDuckingRef.current && isGroundedRef.current ? 0.5 : 1;
      groupRef.current.scale.y = THREE.MathUtils.lerp(
        groupRef.current.scale.y,
        targetScaleY,
        10 * delta
      );
    });

    const dinoColor = isDarkTheme ? '#4ecca3' : '#2d6a4f';

    return (
      <group ref={groupRef} position={[0, 0.5, 0]}>
        <mesh castShadow position={[0, 0.3, 0]}>
          <boxGeometry args={[0.8, 0.8, 0.8]} />
          <meshStandardMaterial color={dinoColor} />
        </mesh>

        <mesh castShadow position={[0.3, 0.5, 0.2]}>
          <boxGeometry args={[0.4, 0.4, 0.3]} />
          <meshStandardMaterial color={dinoColor} />
        </mesh>

        <mesh position={[0.45, 0.55, 0.25]}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshStandardMaterial color="#000" />
        </mesh>
        <mesh position={[0.45, 0.55, 0.15]}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshStandardMaterial color="#000" />
        </mesh>

        <mesh castShadow position={[-0.25, -0.1, 0.2]}>
          <boxGeometry args={[0.2, 0.4, 0.2]} />
          <meshStandardMaterial color={dinoColor} />
        </mesh>
        <mesh castShadow position={[-0.25, -0.1, -0.2]}>
          <boxGeometry args={[0.2, 0.4, 0.2]} />
          <meshStandardMaterial color={dinoColor} />
        </mesh>

        <mesh castShadow position={[-0.35, 0.5, 0]}>
          <boxGeometry args={[0.15, 0.3, 0.4]} />
          <meshStandardMaterial color={dinoColor} />
        </mesh>
      </group>
    );
  }
);

Dino.displayName = 'Dino';
