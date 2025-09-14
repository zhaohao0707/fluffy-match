import { GameTile as GameTileType, PathPoint } from '@/types/game';
import { GAME_CONFIG } from '@/utils/gameLogic';
import GameTile from './GameTile';
import ConnectionLine from './ConnectionLine';
import { useRef, useEffect, useState } from 'react';

interface GameBoardProps {
  tiles: GameTileType[];
  onTileClick: (tile: GameTileType) => void;
  hintTiles?: [GameTileType, GameTileType] | null;
  connectionPath?: PathPoint[] | null;
}

export default function GameBoard({ tiles, onTileClick, hintTiles, connectionPath }: GameBoardProps) {
  const boardRef = useRef<HTMLDivElement>(null);
  const [boardOffset, setBoardOffset] = useState({ x: 0, y: 0 });
  const [tileSize, setTileSize] = useState(64); // 默认大小

  useEffect(() => {
    const updateBoardOffset = () => {
      if (boardRef.current) {
        const rect = boardRef.current.getBoundingClientRect();
        setBoardOffset({ x: rect.left, y: rect.top });
        
        // 根据屏幕大小调整方块尺寸
        const isMobile = window.innerWidth < 768;
        setTileSize(isMobile ? 48 : 64);
      }
    };

    updateBoardOffset();
    window.addEventListener('resize', updateBoardOffset);
    window.addEventListener('scroll', updateBoardOffset);

    return () => {
      window.removeEventListener('resize', updateBoardOffset);
      window.removeEventListener('scroll', updateBoardOffset);
    };
  }, []);

  const isHintTile = (tile: GameTileType): boolean => {
    if (!hintTiles) return false;
    return hintTiles[0].id === tile.id || hintTiles[1].id === tile.id;
  };

  return (
    <div className="relative">
      <div className="bg-gradient-to-br from-pink-100 via-purple-50 to-blue-100 p-4 md:p-6 rounded-2xl shadow-lg">
        <div 
          ref={boardRef}
          className="grid gap-1 md:gap-2 mx-auto relative"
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
      
      {/* 连接线 */}
      {connectionPath && connectionPath.length > 0 && (
        <ConnectionLine
          path={connectionPath}
          tileSize={tileSize}
          boardOffset={boardOffset}
        />
      )}
    </div>
  );
}