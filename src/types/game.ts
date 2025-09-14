export interface GameTile {
  id: string;
  type: number;
  image: string;
  x: number;
  y: number;
  isSelected: boolean;
  isMatched: boolean;
  isAnimating?: boolean;
  animationType?: 'explode' | 'shatter' | 'smoke' | 'fade';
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
  shuffleTimeLeft?: number;
  isShuffling?: boolean;
}

export interface Position {
  x: number;
  y: number;
}

export interface PathPoint {
  x: number;
  y: number;
}

export interface LevelConfig {
  level: number;
  boardWidth: number;
  boardHeight: number;
  timeLimit: number;
  theme: GameTheme;
  style: GameStyle;
  shuffleInterval?: number; // 自动打乱间隔（秒）
  movingTiles?: boolean; // 是否有移动的卡片
  specialEffects?: string[];
}

export interface GameTheme {
  name: string;
  images: string[];
  background: string;
}

export interface GameStyle {
  name: string;
  cardStyle: string;
  effectStyle: string;
}