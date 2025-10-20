import * as THREE from 'three';

interface ObstacleProps {
  position: THREE.Vector3;
  type: 'cactus' | 'bird';
  isDarkTheme: boolean;
}

export const Obstacle = ({ position, type, isDarkTheme }: ObstacleProps) => {
  const obstacleColor = isDarkTheme ? '#e74c3c' : '#c0392b';

  if (type === 'cactus') {
    return (
      <group position={position}>
        <mesh castShadow position={[0, 0.5, 0]}>
          <boxGeometry args={[0.4, 1.2, 0.4]} />
          <meshStandardMaterial color={obstacleColor} />
        </mesh>
        <mesh castShadow position={[0, 0.8, 0]}>
          <boxGeometry args={[0.8, 0.3, 0.3]} />
          <meshStandardMaterial color={obstacleColor} />
        </mesh>
        <mesh castShadow position={[-0.3, 0.5, 0]}>
          <boxGeometry args={[0.2, 0.4, 0.2]} />
          <meshStandardMaterial color={obstacleColor} />
        </mesh>
        <mesh castShadow position={[0.3, 0.5, 0]}>
          <boxGeometry args={[0.2, 0.4, 0.2]} />
          <meshStandardMaterial color={obstacleColor} />
        </mesh>
      </group>
    );
  }

  return (
    <group position={position}>
      <mesh castShadow position={[0, 0, 0]}>
        <boxGeometry args={[0.6, 0.3, 0.6]} />
        <meshStandardMaterial color={isDarkTheme ? '#f39c12' : '#e67e22'} />
      </mesh>
      <mesh castShadow position={[-0.4, 0.1, 0]}>
        <boxGeometry args={[0.6, 0.1, 0.3]} />
        <meshStandardMaterial color={isDarkTheme ? '#f39c12' : '#e67e22'} />
      </mesh>
      <mesh castShadow position={[0.4, 0.1, 0]}>
        <boxGeometry args={[0.6, 0.1, 0.3]} />
        <meshStandardMaterial color={isDarkTheme ? '#f39c12' : '#e67e22'} />
      </mesh>
      <mesh position={[0.1, 0.05, 0.25]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshStandardMaterial color="#000" />
      </mesh>
    </group>
  );
};
