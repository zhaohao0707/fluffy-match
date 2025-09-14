export interface GameTile {
  id: string;
  type: number;
  image: string;
  x: number;
  y: number;
  isSelected: boolean;
  isMatched: boolean;
}

export interface GameState {
  tiles: GameTile[];
  score: number;
  timeLeft: number;
  isPlaying: boolean;
  isPaused: boolean;
  selectedTiles: GameTile[];
  level: number;
  gameOver: boolean;
  gameWon: boolean;
}

export interface Position {
  x: number;
  y: number;
}

export interface PathPoint {
  x: number;
  y: number;
  direction?: 'horizontal' | 'vertical';
}