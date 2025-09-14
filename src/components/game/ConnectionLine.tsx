import { PathPoint } from '@/types/game';
import { GAME_CONFIG } from '@/utils/gameLogic';

interface ConnectionLineProps {
  path: PathPoint[];
  tileSize: number;
  boardOffset: { x: number; y: number };
}

export default function ConnectionLine({ path, tileSize, boardOffset }: ConnectionLineProps) {
  if (path.length < 2) return null;

  // 计算SVG路径
  const svgPath = path.map((point, index) => {
    const x = boardOffset.x + point.x * (tileSize + 8) + tileSize / 2; // 8是gap
    const y = boardOffset.y + point.y * (tileSize + 8) + tileSize / 2;
    
    if (index === 0) {
      return `M ${x} ${y}`;
    } else {
      return `L ${x} ${y}`;
    }
  }).join(' ');

  return (
    <div className="absolute inset-0 pointer-events-none z-10">
      <svg 
        className="w-full h-full"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%'
        }}
      >
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* 外层发光效果 */}
        <path
          d={svgPath}
          stroke="rgba(59, 130, 246, 0.6)"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#glow)"
        />
        
        {/* 主连接线 */}
        <path
          d={svgPath}
          stroke="#3b82f6"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-pulse"
        />
        
        {/* 连接点 */}
        {path.map((point, index) => {
          const x = boardOffset.x + point.x * (tileSize + 8) + tileSize / 2;
          const y = boardOffset.y + point.y * (tileSize + 8) + tileSize / 2;
          
          return (
            <circle
              key={index}
              cx={x}
              cy={y}
              r="6"
              fill="#3b82f6"
              stroke="white"
              strokeWidth="2"
              className="animate-pulse"
            />
          );
        })}
      </svg>
    </div>
  );
}