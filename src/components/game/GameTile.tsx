import { GameTile } from '@/types/game';
import { cn } from '@/lib/utils';

interface GameTileProps {
  tile: GameTile;
  onClick: (tile: GameTile) => void;
  isHint?: boolean;
  cardStyle?: string;
}

export default function GameTileComponent({ tile, onClick, isHint = false, cardStyle = '' }: GameTileProps) {
  const handleClick = () => {
    if (!tile.isMatched && !tile.isAnimating) {
      onClick(tile);
    }
  };

  if (tile.isMatched && !tile.isAnimating) {
    return <div className="w-16 h-16 md:w-20 md:h-20" />; // 空占位符
  }

  return (
    <div
      className={cn(
        "relative w-16 h-16 md:w-20 md:h-20 cursor-pointer transition-all duration-200 transform hover:scale-105",
        cardStyle,
        {
          "ring-4 ring-blue-400 ring-opacity-75 scale-110": tile.isSelected,
          "ring-4 ring-yellow-400 ring-opacity-75 animate-pulse": isHint,
          "opacity-0 pointer-events-none": tile.isMatched,
          "animate-explode": tile.isAnimating && tile.animationType === 'explode',
          "animate-shatter": tile.isAnimating && tile.animationType === 'shatter',
          "animate-smoke": tile.isAnimating && tile.animationType === 'smoke',
          "animate-fade-out": tile.isAnimating && tile.animationType === 'fade',
        }
      )}
      onClick={handleClick}
      data-tile-id={tile.id}
      data-grid-x={tile.x}
      data-grid-y={tile.y}
    >
      <img
        src={tile.image}
        alt={`Tile ${tile.type}`}
        className="w-full h-full object-cover"
        draggable={false}
      />
      
      {/* 爆炸效果 */}
      {tile.isAnimating && tile.animationType === 'explode' && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-yellow-400 rounded-full animate-ping opacity-75" />
          <div className="absolute inset-0 bg-orange-500 rounded-full animate-ping opacity-50" style={{ animationDelay: '0.1s' }} />
          <div className="absolute inset-0 bg-red-500 rounded-full animate-ping opacity-25" style={{ animationDelay: '0.2s' }} />
        </div>
      )}
      
      {/* 破碎效果 */}
      {tile.isAnimating && tile.animationType === 'shatter' && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-white opacity-50 animate-bounce" />
          <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-white opacity-50 animate-bounce" style={{ animationDelay: '0.1s' }} />
          <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-white opacity-50 animate-bounce" style={{ animationDelay: '0.2s' }} />
          <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-white opacity-50 animate-bounce" style={{ animationDelay: '0.3s' }} />
        </div>
      )}
      
      {/* 烟雾效果 */}
      {tile.isAnimating && tile.animationType === 'smoke' && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gray-400 rounded-full opacity-60 animate-ping" />
          <div className="absolute inset-0 bg-gray-300 rounded-full opacity-40 animate-ping" style={{ animationDelay: '0.2s' }} />
          <div className="absolute inset-0 bg-gray-200 rounded-full opacity-20 animate-ping" style={{ animationDelay: '0.4s' }} />
        </div>
      )}
    </div>
  );
}