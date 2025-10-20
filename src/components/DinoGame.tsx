import { Canvas } from '@react-three/fiber';
import { Sky, OrbitControls } from '@react-three/drei';
import { Suspense, useState, useEffect, useRef } from 'react';
import { GameScene } from './GameScene';
import { GameUI } from './GameUI';

export type GameState = 'menu' | 'playing' | 'gameover';

export const DinoGame = () => {
  const [gameState, setGameState] = useState<GameState>('menu');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('dinoHighScore');
    if (stored) setHighScore(parseInt(stored));
  }, []);

  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('dinoHighScore', score.toString());
    }
  }, [score, highScore]);

  const startGame = () => {
    setScore(0);
    setGameState('playing');
  };

  const endGame = () => {
    setGameState('gameover');
    playGameOverSound();
  };

  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme);
  };

  const playJumpSound = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new AudioContext();
    }
    const ctx = audioContextRef.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.frequency.setValueAtTime(400, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.1);

    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.1);
  };

  const playGameOverSound = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new AudioContext();
    }
    const ctx = audioContextRef.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.frequency.setValueAtTime(200, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.3);

    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.3);
  };

  return (
    <div className="game-container">
      <GameUI
        gameState={gameState}
        score={score}
        highScore={highScore}
        isDarkTheme={isDarkTheme}
        onStart={startGame}
        onToggleTheme={toggleTheme}
      />

      <Canvas
        camera={{ position: [0, 5, 10], fov: 60 }}
        shadows
        style={{ background: isDarkTheme ? '#1a1a2e' : '#87ceeb' }}
      >
        <Suspense fallback={null}>
          <Sky
            sunPosition={isDarkTheme ? [0, -1, 0] : [100, 20, 100]}
            turbidity={isDarkTheme ? 10 : 8}
            rayleigh={isDarkTheme ? 0.5 : 2}
          />

          <ambientLight intensity={isDarkTheme ? 0.3 : 0.5} />
          <directionalLight
            position={[10, 10, 5]}
            intensity={isDarkTheme ? 0.5 : 1}
            castShadow
            shadow-mapSize={[1024, 1024]}
          />

          <GameScene
            gameState={gameState}
            onScoreUpdate={setScore}
            onGameOver={endGame}
            onJump={playJumpSound}
            isDarkTheme={isDarkTheme}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};
