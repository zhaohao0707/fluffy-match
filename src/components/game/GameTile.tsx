import { GameTile } from '@/types/game';
import { useEffect, useState } from 'react';

interface GameTileProps {
  tile: GameTile;
  onClick: (tile: GameTile) => void;
  isHint?: boolean;
  cardStyle: string;
  isMoving?: boolean;
}

export default function GameTileComponent({ tile, onClick, isHint = false, cardStyle, isMoving = false }: GameTileProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (tile.isAnimating) {
      setIsAnimating(true);
      const timer = setTimeout(() => {
        setIsAnimating(false);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [tile.isAnimating]);

  if (tile.isMatched && !isAnimating) {
    return <div className="w-11 h-11 md:w-14 md:h-14" />;
  }

  const getAnimationClass = () => {
    if (!tile.isAnimating || !tile.animationType) return '';
    
    switch (tile.animationType) {
      case 'explode':
        return 'animate-explode';
      case 'shatter':
        return 'animate-shatter';
      case 'smoke':
        return 'animate-smoke';
      case 'fade':
        return 'animate-fade-out';
      default:
        return '';
    }
  };

  const getCardStyleClass = () => {
    let baseStyle = `w-11 h-11 md:w-14 md:h-14 ${cardStyle} cursor-pointer transition-all duration-300 relative overflow-hidden`;
    
    if (tile.isSelected) {
      baseStyle += ' ring-4 ring-blue-400 ring-opacity-75 scale-110 shadow-2xl';
    } else {
      baseStyle += ' hover:scale-105 hover:shadow-xl';
    }
    
    if (isHint) {
      baseStyle += ' ring-4 ring-yellow-400 ring-opacity-75 animate-pulse';
    }
    
    if (isMoving && !tile.isSelected && !tile.isMatched) {
      baseStyle += ' animate-float';
    }
    
    return baseStyle;
  };

  return (
    <div
      className={`${getCardStyleClass()} ${getAnimationClass()}`}
      onClick={() => onClick(tile)}
      data-tile-id={tile.id}
      data-tile-type={tile.type}
    >
      {/* 卡片背景 */}
      <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-100 rounded-inherit" />
      
      {/* 卡片图片 */}
      <img
        src={tile.image}
        alt={`Tile ${tile.type}`}
        className="w-full h-full object-cover rounded-inherit relative z-10"
        loading="lazy"
      />
      
      {/* 选中状态光效 */}
      {tile.isSelected && (
        <div className="absolute inset-0 bg-blue-400 bg-opacity-30 rounded-inherit animate-pulse z-20" />
      )}
      
      {/* 提示状态光效 */}
      {isHint && (
        <div className="absolute inset-0 bg-yellow-400 bg-opacity-40 rounded-inherit animate-pulse z-20" />
      )}
      
      {/* 消除特效粒子 */}
      {tile.isAnimating && (
        <>
          {/* 爆炸粒子 */}
          {tile.animationType === 'explode' && (
            <div className="absolute inset-0 z-30 pointer-events-none">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-yellow-400 rounded-full"
                  style={{
                    top: `${20 + Math.random() * 60}%`,
                    left: `${20 + Math.random() * 60}%`,
                    animation: `explode-particle 0.6s ease-out ${i * 0.05}s forwards`
                  }}
                />
              ))}
              {/* 中心爆炸光效 */}
              <div className="absolute inset-0 bg-yellow-300 rounded-inherit opacity-80 animate-ping" />
            </div>
          )}
          
          {/* 破碎效果 */}
          {tile.animationType === 'shatter' && (
            <div className="absolute inset-0 z-30 pointer-events-none">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-3 h-3 bg-blue-400 opacity-70"
                  style={{
                    top: `${10 + Math.random() * 80}%`,
                    left: `${10 + Math.random() * 80}%`,
                    transform: `rotate(${Math.random() * 360}deg)`,
                    animation: `shatter-piece 0.8s ease-out ${i * 0.1}s forwards`
                  }}
                />
              ))}
              {/* 裂纹效果 */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-blue-200 to-transparent opacity-60 animate-pulse" />
            </div>
          )}
          
          {/* 烟雾效果 */}
          {tile.animationType === 'smoke' && (
            <div className="absolute inset-0 z-30 pointer-events-none">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-4 h-4 bg-gray-400 rounded-full opacity-60"
                  style={{
                    top: `${30 + Math.random() * 40}%`,
                    left: `${30 + Math.random() * 40}%`,
                    animation: `smoke-puff 1s ease-out ${i * 0.2}s forwards`
                  }}
                />
              ))}
              {/* 烟雾背景 */}
              <div className="absolute inset-0 bg-gray-300 bg-opacity-50 rounded-inherit animate-pulse" />
            </div>
          )}
          
          {/* 淡出效果 */}
          {tile.animationType === 'fade' && (
            <div className="absolute inset-0 z-30 pointer-events-none">
              <div className="absolute inset-0 bg-white rounded-inherit animate-pulse opacity-80" />
              {/* 星光效果 */}
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-white rounded-full"
                  style={{
                    top: `${25 + Math.random() * 50}%`,
                    left: `${25 + Math.random() * 50}%`,
                    animation: `twinkle 0.5s ease-out ${i * 0.1}s forwards`
                  }}
                />
              ))}
            </div>
          )}
        </>
      )}
      
      {/* 移动卡片的轨迹效果 */}
      {isMoving && !tile.isSelected && !tile.isMatched && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20 animate-pulse z-10" />
      )}
    </div>
  );
}