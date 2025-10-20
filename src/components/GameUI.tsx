import { Moon, Sun } from 'lucide-react';
import { GameState } from './DinoGame';

interface GameUIProps {
  gameState: GameState;
  score: number;
  highScore: number;
  isDarkTheme: boolean;
  onStart: () => void;
  onToggleTheme: () => void;
}

export const GameUI = ({
  gameState,
  score,
  highScore,
  isDarkTheme,
  onStart,
  onToggleTheme,
}: GameUIProps) => {
  return (
    <>
      <div className="score-display">
        <div className="score">Score: {Math.floor(score)}</div>
        <div className="high-score">Best: {Math.floor(highScore)}</div>
      </div>

      <button className="theme-toggle" onClick={onToggleTheme}>
        {isDarkTheme ? <Sun size={24} /> : <Moon size={24} />}
      </button>

      {gameState === 'menu' && (
        <div className="menu-overlay">
          <h1 className="game-title">DINO RUNNER 3D</h1>
          <p className="game-instructions">
            Press <kbd>SPACE</kbd> to jump
            <br />
            Press <kbd>DOWN</kbd> to duck
          </p>
          <button className="start-button" onClick={onStart}>
            START GAME
          </button>
        </div>
      )}

      {gameState === 'gameover' && (
        <div className="menu-overlay">
          <h1 className="game-title">GAME OVER</h1>
          <p className="final-score">Score: {Math.floor(score)}</p>
          {score === highScore && score > 0 && (
            <p className="new-record">NEW HIGH SCORE!</p>
          )}
          <button className="start-button" onClick={onStart}>
            RESTART
          </button>
        </div>
      )}

      {gameState === 'playing' && (
        <div className="controls-hint">
          <kbd>SPACE</kbd> Jump • <kbd>↓</kbd> Duck
        </div>
      )}
    </>
  );
};
