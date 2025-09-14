import { GameTile as GameTileType } from '@/types/game';
import { cn } from '@/lib/utils';

interface GameTileProps {
  tile: GameTileType;
  onClick: (tile: GameTileType) => void;
  isHint?: boolean;
}

export default function GameTile({ tile, onClick, isHint = false }: GameTileProps) {
  if (tile.isMatched) {
    return (
      <div 
        className="w-12 h-12 md:w-16 md:h-16 border border-gray-200 bg-gray-100 rounded-lg opacity-30"
        data-tile-id={tile.id}
        data-grid-x={tile.x}
        data-grid-y={tile.y}
      />
    );
  }

  return (
    <div
      className={cn(
        "w-12 h-12 md:w-16 md:h-16 border-2 rounded-lg cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-lg",
        "bg-white shadow-md flex items-center justify-center overflow-hidden",
        tile.isSelected && "border-blue-500 bg-blue-50 scale-105 shadow-lg",
        isHint && "animate-pulse border-yellow-400 bg-yellow-50",
        !tile.isSelected && !isHint && "border-gray-300 hover:border-gray-400"
      )}
      onClick={() => onClick(tile)}
      data-tile-id={tile.id}
      data-grid-x={tile.x}
      data-grid-y={tile.y}
    >
      <img
        src={tile.image}
        alt={`萌宠 ${tile.type}`}
        className="w-10 h-10 md:w-12 md:h-12 object-cover rounded"
        loading="lazy"
      />
    </div>
  );
}