import { GameTile, LevelConfig, Obstacle } from '@/types/game';
import GameTileComponent from './GameTile';
import ObstacleCell from './ObstacleCell';

interface GameBoardProps {
  tiles: GameTile[];
  obstacles: Obstacle[];
  onTileClick: (tile: GameTile) => void;
  onObstacleClick?: (obstacle: Obstacle) => void;
  hintTiles: [GameTile, GameTile] | null;
  levelConfig: LevelConfig;
}

export default function GameBoard({ 
  tiles, 
  obstacles, 
  onTileClick, 
  onObstacleClick,
  hintTiles, 
  levelConfig 
}: GameBoardProps) {
  const { boardWidth, boardHeight, theme, style } = levelConfig;

  return (
    <div 
      className="relative p-6 rounded-2xl shadow-2xl"
      style={{
        backgroundImage: `url(${theme.background})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* 背景遮罩 */}
      <div className="absolute inset-0 bg-black bg-opacity-20 rounded-2xl" />
      
      {/* 游戏网格 */}
      <div 
        className="relative grid gap-1 md:gap-2 p-2 md:p-4 bg-white bg-opacity-90 rounded-xl backdrop-blur-sm"
        style={{
          gridTemplateColumns: `repeat(${boardWidth}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${boardHeight}, minmax(0, 1fr))`
        }}
      >
        {Array.from({ length: boardHeight }, (_, y) =>
          Array.from({ length: boardWidth }, (_, x) => {
            const tile = tiles.find(t => t.x === x && t.y === y);
            const obstacle = obstacles.find(obs => obs.x === x && obs.y === y);
            const isHinted = hintTiles && tile && 
              (hintTiles[0].id === tile.id || hintTiles[1].id === tile.id);

            return (
              <div key={`${x}-${y}`} className="flex items-center justify-center relative">
                {obstacle ? (
                  <ObstacleCell
                    obstacle={obstacle}
                    onClick={onObstacleClick}
                  />
                ) : tile && !tile.isMatched ? (
                  <GameTileComponent
                    tile={tile}
                    onClick={onTileClick}
                    isHint={isHinted}
                    cardStyle={style.cardStyle}
                    isMoving={levelConfig.movingTiles}
                  />
                ) : tile && tile.isMatched && tile.isAnimating ? (
                  <GameTileComponent
                    tile={tile}
                    onClick={onTileClick}
                    isHint={isHinted}
                    cardStyle={style.cardStyle}
                    isMoving={levelConfig.movingTiles}
                  />
                ) : (
                  <div className="w-11 h-11 md:w-14 md:h-14" />
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}