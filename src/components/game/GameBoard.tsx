import { GameTile, PathPoint, LevelConfig } from '@/types/game';
import GameTileComponent from './GameTile';
import ConnectionLine from './ConnectionLine';

interface GameBoardProps {
  tiles: GameTile[];
  onTileClick: (tile: GameTile) => void;
  hintTiles?: [GameTile, GameTile] | null;
  connectionPath?: PathPoint[] | null;
  connectionTiles?: [GameTile, GameTile] | null;
  levelConfig: LevelConfig;
}

export default function GameBoard({ 
  tiles, 
  onTileClick, 
  hintTiles, 
  connectionPath, 
  connectionTiles,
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
        className="relative grid gap-2 p-4 bg-white bg-opacity-90 rounded-xl backdrop-blur-sm"
        style={{
          gridTemplateColumns: `repeat(${boardWidth}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${boardHeight}, minmax(0, 1fr))`
        }}
      >
        {Array.from({ length: boardHeight }, (_, y) =>
          Array.from({ length: boardWidth }, (_, x) => {
            const tile = tiles.find(t => t.x === x && t.y === y);
            const isHinted = hintTiles && tile && 
              (hintTiles[0].id === tile.id || hintTiles[1].id === tile.id);

            return (
              <div key={`${x}-${y}`} className="flex items-center justify-center">
                {tile ? (
                  <GameTileComponent
                    tile={tile}
                    onClick={onTileClick}
                    isHint={isHinted}
                    cardStyle={style.cardStyle}
                  />
                ) : (
                  <div className="w-16 h-16 md:w-20 md:h-20" />
                )}
              </div>
            );
          })
        )}
      </div>

      {/* 连接线 */}
      {connectionPath && connectionTiles && (
        <ConnectionLine
          path={connectionPath}
          startTileId={connectionTiles[0].id}
          endTileId={connectionTiles[1].id}
        />
      )}
    </div>
  );
}