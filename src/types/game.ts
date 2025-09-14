export interface Position {
  x: number;
  y: number;
}

export interface PathPoint extends Position {}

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

export interface Obstacle {
  id: string;
  type: 'rock' | 'box' | 'ice' | 'chain';
  x: number;
  y: number;
  health: number;
  isDestructible: boolean;
}

export interface PowerUp {
  type: 'hint' | 'shuffle' | 'bomb';
  count: number;
  maxCount: number;
}

export interface LevelObjective {
  type: 'classic' | 'collect' | 'puzzle' | 'survival';
  description: string;
  target?: {
    tileType?: number;
    count?: number;
  };
  maxMoves?: number;
}

export interface GameTheme {
  name: string;
  images: string[];
  background: string;
}

export interface GameStyle {
  name: string;
  cardStyle: string;
  effectStyle: 'explode' | 'shatter' | 'smoke' | 'fade';
}

export interface LevelConfig {
  level: number;
  boardWidth: number;
  boardHeight: number;
  timeLimit: number;
  theme: GameTheme;
  style: GameStyle;
  shuffleInterval?: number;
  movingTiles?: boolean;
  obstacles?: Obstacle[];
  powerUps?: PowerUp[];
  objective: LevelObjective;
  minTileTypes: number;
}

export interface GameState {
  tiles: GameTile[];
  obstacles: Obstacle[];
  powerUps: PowerUp[];
  score: number;
  timeLeft: number;
  movesLeft?: number;
  isPlaying: boolean;
  isPaused: boolean;
  selectedTiles: GameTile[];
  level: number;
  gameOver: boolean;
  gameWon: boolean;
  shuffleTimeLeft?: number;
  isShuffling: boolean;
  objective: LevelObjective;
  objectiveProgress: number;
}