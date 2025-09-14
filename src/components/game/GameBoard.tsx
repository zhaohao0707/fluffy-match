import { GameTile as GameTileType } from '@/types/game';
import { GAME_CONFIG } from '@/utils/gameLogic';
import GameTile from './GameTile';

interface GameBoardProps {
  tiles: GameTileType[];
  onTileClick: (tile: GameTileType) => void;
  hintTiles?: [GameTileType, GameTileType] | null;
}

export default function GameBoard({ tiles, onTileClick, hintTiles }: GameBoardProps) {
  const isHintTile = (tile: GameTileType): boolean => {
    if (!hintTiles) return false;
    return hintTiles[0].id === tile.id || hintTiles[1].id === tile.id;
  };

  return (
    <div className="bg-gradient-to-br from-pink-100 via-purple-50 to-blue-100 p-4 md:p-6 rounded-2xl shadow-lg">
      <div 
        className="grid gap-1 md:gap-2 mx-auto"
        style={{
          gridTemplateColumns: `repeat(${GAME_CONFIG.BOARD_WIDTH}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${GAME_CONFIG.BOARD_HEIGHT}, minmax(0, 1fr))`,
          maxWidth: 'fit-content'
        }}
      >
        {Array.from({ length: GAME_CONFIG.BOARD_HEIGHT }, (_, y) =>
          Array.from({ length: GAME_CONFIG.BOARD_WIDTH }, (_, x) => {
            const tile = tiles.find(t => t.x === x && t.y === y);
            if (!tile) {
              return (
                <div 
                  key={`empty-${x}-${y}`} 
                  className="w-12 h-12 md:w-16 md:h-16" 
                />
              );
            }
            return (
              <GameTile
                key={tile.id}
                tile={tile}
                onClick={onTileClick}
                isHint={isHintTile(tile)}
              />
            );
          })
        )}
      </div>
    </div>
  );
}