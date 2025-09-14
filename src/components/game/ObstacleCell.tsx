import { Obstacle } from '@/types/game';
import { Mountain, Package, Snowflake, Link } from 'lucide-react';

interface ObstacleCellProps {
  obstacle: Obstacle;
  onClick?: (obstacle: Obstacle) => void;
}

export default function ObstacleCell({ obstacle, onClick }: ObstacleCellProps) {
  const getObstacleIcon = () => {
    switch (obstacle.type) {
      case 'rock':
        return <Mountain className="w-8 h-8 text-gray-600" />;
      case 'box':
        return <Package className="w-8 h-8 text-amber-600" />;
      case 'ice':
        return <Snowflake className="w-8 h-8 text-blue-400" />;
      case 'chain':
        return <Link className="w-8 h-8 text-gray-800" />;
      default:
        return null;
    }
  };

  const getObstacleStyle = () => {
    const baseStyle = "w-11 h-11 md:w-14 md:h-14 flex items-center justify-center transition-all duration-300 cursor-pointer";
    
    switch (obstacle.type) {
      case 'rock':
        return `${baseStyle} bg-gradient-to-br from-gray-500 to-gray-700 rounded-lg shadow-lg border-2 border-gray-400`;
      case 'box':
        return `${baseStyle} bg-gradient-to-br from-amber-400 to-amber-600 rounded-md shadow-lg border-2 border-amber-300 hover:scale-105`;
      case 'ice':
        return `${baseStyle} bg-gradient-to-br from-blue-200 to-blue-400 rounded-lg shadow-lg border-2 border-blue-300 hover:scale-105 ${obstacle.health > 1 ? 'animate-pulse' : ''}`;
      case 'chain':
        return `${baseStyle} bg-gradient-to-br from-gray-600 to-gray-800 rounded-sm shadow-lg border-2 border-gray-500 hover:scale-105`;
      default:
        return baseStyle;
    }
  };

  return (
    <div
      className={getObstacleStyle()}
      onClick={() => onClick?.(obstacle)}
      data-obstacle-id={obstacle.id}
    >
      {getObstacleIcon()}
      
      {/* 显示生命值 */}
      {obstacle.health > 1 && (
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold shadow-lg">
          {obstacle.health}
        </div>
      )}
      
      {/* 特殊效果 */}
      {obstacle.type === 'ice' && (
        <div className="absolute inset-0 bg-blue-200 bg-opacity-30 rounded-lg animate-pulse" />
      )}
      
      {obstacle.type === 'chain' && (
        <div className="absolute inset-0 bg-gray-400 bg-opacity-20 rounded-sm animate-pulse" />
      )}
    </div>
  );
}