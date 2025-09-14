import { PathPoint } from '@/types/game';
import { useEffect, useState } from 'react';

interface ConnectionLineProps {
  path: PathPoint[];
  startTileId: string;
  endTileId: string;
}

export default function ConnectionLine({ path, startTileId, endTileId }: ConnectionLineProps) {
  const [svgPath, setSvgPath] = useState<string>('');
  const [points, setPoints] = useState<Array<{ x: number; y: number }>>([]);

  useEffect(() => {
    if (path.length < 2) return;

    // 获取实际的DOM元素位置
    const startElement = document.querySelector(`[data-tile-id="${startTileId}"]`) as HTMLElement;
    const endElement = document.querySelector(`[data-tile-id="${endTileId}"]`) as HTMLElement;

    if (!startElement || !endElement) return;

    // 获取元素的中心点坐标
    const getElementCenter = (element: HTMLElement) => {
      const rect = element.getBoundingClientRect();
      return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2
      };
    };

    const startCenter = getElementCenter(startElement);
    const endCenter = getElementCenter(endElement);

    // 如果路径只有两个点（直接连接），直接连接两个方块中心
    if (path.length === 2) {
      const pathString = `M ${startCenter.x} ${startCenter.y} L ${endCenter.x} ${endCenter.y}`;
      setSvgPath(pathString);
      setPoints([startCenter, endCenter]);
      return;
    }

    // 对于有转弯的路径，需要计算中间点的实际位置
    const calculateRealPosition = (gridPoint: PathPoint) => {
      // 找到网格中对应位置的元素
      const gridElement = document.querySelector(`[data-grid-x="${gridPoint.x}"][data-grid-y="${gridPoint.y}"]`) as HTMLElement;
      if (gridElement) {
        return getElementCenter(gridElement);
      }
      
      // 如果找不到对应的网格元素，根据起始和结束位置估算
      const gridWidth = 12; // GAME_CONFIG.BOARD_WIDTH
      const gridHeight = 8; // GAME_CONFIG.BOARD_HEIGHT
      
      // 计算网格的大小和位置
      const boardElement = startElement.closest('.grid');
      if (boardElement) {
        const boardRect = boardElement.getBoundingClientRect();
        const cellWidth = boardRect.width / gridWidth;
        const cellHeight = boardRect.height / gridHeight;
        
        return {
          x: boardRect.left + (gridPoint.x + 0.5) * cellWidth,
          y: boardRect.top + (gridPoint.y + 0.5) * cellHeight
        };
      }
      
      return { x: 0, y: 0 };
    };

    // 构建路径点数组
    const realPoints = [startCenter];
    
    // 添加中间转弯点
    for (let i = 1; i < path.length - 1; i++) {
      realPoints.push(calculateRealPosition(path[i]));
    }
    
    realPoints.push(endCenter);

    // 构建SVG路径字符串
    const pathString = realPoints.map((point, index) => {
      if (index === 0) {
        return `M ${point.x} ${point.y}`;
      } else {
        return `L ${point.x} ${point.y}`;
      }
    }).join(' ');

    setSvgPath(pathString);
    setPoints(realPoints);
  }, [path, startTileId, endTileId]);

  if (!svgPath || points.length < 2) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      <svg 
        className="w-full h-full"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh'
        }}
      >
        <defs>
          <filter id="connection-glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <linearGradient id="connection-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8"/>
            <stop offset="50%" stopColor="#06b6d4" stopOpacity="1"/>
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.8"/>
          </linearGradient>
        </defs>
        
        {/* 外层发光效果 */}
        <path
          d={svgPath}
          stroke="rgba(59, 130, 246, 0.4)"
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#connection-glow)"
        />
        
        {/* 主连接线 */}
        <path
          d={svgPath}
          stroke="url(#connection-gradient)"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-pulse"
          strokeDasharray="10 5"
          strokeDashoffset="0"
        >
          <animate
            attributeName="stroke-dashoffset"
            values="0;-15"
            dur="1s"
            repeatCount="indefinite"
          />
        </path>
        
        {/* 连接点 */}
        {points.map((point, index) => (
          <circle
            key={index}
            cx={point.x}
            cy={point.y}
            r={index === 0 || index === points.length - 1 ? "8" : "6"}
            fill={index === 0 || index === points.length - 1 ? "#06b6d4" : "#3b82f6"}
            stroke="white"
            strokeWidth="3"
            className="animate-pulse"
            style={{
              filter: 'drop-shadow(0 0 6px rgba(59, 130, 246, 0.6))'
            }}
          />
        ))}
      </svg>
    </div>
  );
}