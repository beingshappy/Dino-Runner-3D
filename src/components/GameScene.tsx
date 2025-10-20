import { useFrame } from '@react-three/fiber';
import { useRef, useState, useEffect } from 'react';
import { Dino } from './Dino';
import { Ground } from './Ground';
import { Obstacle } from './Obstacle';
import { GameState } from './DinoGame';
import * as THREE from 'three';

interface GameSceneProps {
  gameState: GameState;
  onScoreUpdate: (score: number) => void;
  onGameOver: () => void;
  onJump: () => void;
  isDarkTheme: boolean;
}

interface ObstacleData {
  id: number;
  position: THREE.Vector3;
  type: 'cactus' | 'bird';
}

export const GameScene = ({
  gameState,
  onScoreUpdate,
  onGameOver,
  onJump,
  isDarkTheme,
}: GameSceneProps) => {
  const [obstacles, setObstacles] = useState<ObstacleData[]>([]);
  const [speed, setSpeed] = useState(5);
  const scoreRef = useRef(0);
  const obstacleIdRef = useRef(0);
  const spawnTimerRef = useRef(0);
  const dinoRef = useRef<THREE.Group>(null);

  useEffect(() => {
    if (gameState === 'playing') {
      setObstacles([]);
      setSpeed(5);
      scoreRef.current = 0;
      spawnTimerRef.current = 0;
    }
  }, [gameState]);

  useFrame((_, delta) => {
    if (gameState !== 'playing') return;

    scoreRef.current += delta * 10;
    onScoreUpdate(scoreRef.current);

    const newSpeed = 5 + Math.floor(scoreRef.current / 100) * 0.5;
    setSpeed(newSpeed);

    spawnTimerRef.current += delta;
    const spawnInterval = Math.max(1.5, 2.5 - Math.floor(scoreRef.current / 200) * 0.2);

    if (spawnTimerRef.current > spawnInterval) {
      spawnTimerRef.current = 0;
      const type = Math.random() > 0.7 ? 'bird' : 'cactus';
      const newObstacle: ObstacleData = {
        id: obstacleIdRef.current++,
        position: new THREE.Vector3(20, type === 'bird' ? 1.5 : 0, 0),
        type,
      };
      setObstacles((prev) => [...prev, newObstacle]);
    }

    setObstacles((prev) =>
      prev
        .map((obs) => ({
          ...obs,
          position: new THREE.Vector3(
            obs.position.x - speed * delta,
            obs.position.y,
            obs.position.z
          ),
        }))
        .filter((obs) => obs.position.x > -10)
    );

    if (dinoRef.current) {
      const dinoBox = new THREE.Box3().setFromObject(dinoRef.current);

      for (const obs of obstacles) {
        if (obs.position.x > -2 && obs.position.x < 2) {
          const obsBox = new THREE.Box3(
            new THREE.Vector3(obs.position.x - 0.5, obs.position.y, obs.position.z - 0.5),
            new THREE.Vector3(obs.position.x + 0.5, obs.position.y + 1, obs.position.z + 0.5)
          );

          if (dinoBox.intersectsBox(obsBox)) {
            onGameOver();
            break;
          }
        }
      }
    }
  });

  return (
    <>
      <Ground isDarkTheme={isDarkTheme} />
      <Dino
        ref={dinoRef}
        gameState={gameState}
        onJump={onJump}
        isDarkTheme={isDarkTheme}
      />
      {obstacles.map((obs) => (
        <Obstacle
          key={obs.id}
          position={obs.position}
          type={obs.type}
          isDarkTheme={isDarkTheme}
        />
      ))}
    </>
  );
};
