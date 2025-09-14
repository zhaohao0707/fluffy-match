import { GameTile, Position, PathPoint } from '@/types/game';

// 萌宠图片数组
export const PET_IMAGES = [
  'https://miaoda-site-img.cdn.bcebos.com/dc910911-66b0-44fc-90a7-4055558f1a59/images/291ddb92-911d-11f0-8500-dacf15c4e777_0.jpg', // 小猫咪
  'https://miaoda-site-img.cdn.bcebos.com/f4e3aa90-6231-4c0f-8b58-ff6b47e7daef/images/28faf6c2-911d-11f0-814b-627aacd6fc83_0.jpg', // 小狗
  'https://miaoda-site-img.cdn.bcebos.com/5799fa21-c592-434c-a8f7-4e54469c03e2/images/2c0130f2-911d-11f0-a567-1ea3ef713798_0.jpg', // 小兔子
  'https://miaoda-site-img.cdn.bcebos.com/42cd9c1b-384f-491a-811f-8440cb586409/images/2af18806-911d-11f0-814b-627aacd6fc83_0.jpg', // 小熊猫
  'https://miaoda-site-img.cdn.bcebos.com/3e532dd9-db66-468b-87a3-b6b85e824f7d/images/2b4384d0-911d-11f0-8500-dacf15c4e777_0.jpg', // 小仓鼠
  'https://miaoda-site-img.cdn.bcebos.com/65be3e7d-9b4d-48c2-9606-b36d7cb508b3/images/2c507ac2-911d-11f0-814b-627aacd6fc83_0.jpg', // 小狐狸
  'https://miaoda-site-img.cdn.bcebos.com/1684741e-6396-4c06-84b8-d0bd264b6284/images/2c9c2d64-911d-11f0-8500-dacf15c4e777_0.jpg', // 小企鹅
  'https://miaoda-site-img.cdn.bcebos.com/34af5695-7ef2-4e8c-90ae-5428e62de0fc/images/2d46e0a6-911d-11f0-a567-1ea3ef713798_0.jpg', // 小猪
];

// 游戏配置
export const GAME_CONFIG = {
  BOARD_WIDTH: 8,
  BOARD_HEIGHT: 8,
  INITIAL_TIME: 300, // 5分钟
  POINTS_PER_MATCH: 100,
  TIME_BONUS: 10,
};

// 生成游戏棋盘
export function generateGameBoard(): GameTile[] {
  const tiles: GameTile[] = [];
  const totalTiles = GAME_CONFIG.BOARD_WIDTH * GAME_CONFIG.BOARD_HEIGHT;
  const pairsNeeded = totalTiles / 2;
  
  // 确保有偶数个方块
  const tilesData: Array<{ type: number; image: string }> = [];
  
  for (let i = 0; i < pairsNeeded; i++) {
    const type = i % PET_IMAGES.length;
    const image = PET_IMAGES[type];
    
    // 每种类型添加两个
    tilesData.push({ type, image });
    tilesData.push({ type, image });
  }
  
  // 打乱数组
  shuffleArray(tilesData);
  
  // 创建游戏方块
  let index = 0;
  for (let y = 0; y < GAME_CONFIG.BOARD_HEIGHT; y++) {
    for (let x = 0; x < GAME_CONFIG.BOARD_WIDTH; x++) {
      if (index < tilesData.length) {
        const tileData = tilesData[index];
        tiles.push({
          id: `${x}-${y}`,
          type: tileData.type,
          image: tileData.image,
          x,
          y,
          isSelected: false,
          isMatched: false,
        });
        index++;
      }
    }
  }
  
  return tiles;
}

// 打乱数组
function shuffleArray<T>(array: T[]): void {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// 检查两个方块是否可以连接并返回路径
export function canConnect(tile1: GameTile, tile2: GameTile, tiles: GameTile[]): boolean | PathPoint[] {
  if (tile1.type !== tile2.type || tile1.id === tile2.id) {
    return false;
  }
  
  // 创建扩展的棋盘状态数组（包含外围一圈空白区域）
  const extendedWidth = GAME_CONFIG.BOARD_WIDTH + 2;
  const extendedHeight = GAME_CONFIG.BOARD_HEIGHT + 2;
  const board: boolean[][] = Array(extendedHeight)
    .fill(null)
    .map(() => Array(extendedWidth).fill(false));
  
  // 标记已匹配的方块为阻挡（坐标偏移+1）
  tiles.forEach(tile => {
    if (!tile.isMatched && tile.id !== tile1.id && tile.id !== tile2.id) {
      board[tile.y + 1][tile.x + 1] = true;
    }
  });
  
  return findPathWithPoints(
    { x: tile1.x + 1, y: tile1.y + 1 },
    { x: tile2.x + 1, y: tile2.y + 1 },
    board,
    { x: tile1.x, y: tile1.y },
    { x: tile2.x, y: tile2.y }
  );
}

// 寻找连接路径并返回路径点（最多两个转弯）
function findPathWithPoints(
  start: Position, 
  end: Position, 
  board: boolean[][],
  originalStart: Position,
  originalEnd: Position
): PathPoint[] | false {
  // 直接连接
  const directPath = getDirectPath(start, end, board);
  if (directPath) {
    return convertToOriginalCoordinates(directPath, originalStart, originalEnd);
  }
  
  // 一个转弯
  const oneCornerPath = getOneCornerPath(start, end, board);
  if (oneCornerPath) {
    return convertToOriginalCoordinates(oneCornerPath, originalStart, originalEnd);
  }
  
  // 两个转弯
  const twoCornerPath = getTwoCornerPath(start, end, board);
  if (twoCornerPath) {
    return convertToOriginalCoordinates(twoCornerPath, originalStart, originalEnd);
  }
  
  return false;
}

// 将扩展坐标转换回原始坐标
function convertToOriginalCoordinates(
  path: PathPoint[], 
  originalStart: Position, 
  originalEnd: Position
): PathPoint[] {
  const result = path.map((point, index) => {
    if (index === 0) {
      return originalStart;
    } else if (index === path.length - 1) {
      return originalEnd;
    } else {
      return { x: point.x - 1, y: point.y - 1 };
    }
  });
  return result;
}

// 获取直接路径的点
function getDirectPath(start: Position, end: Position, board: boolean[][]): PathPoint[] | null {
  if (start.x === end.x) {
    // 垂直路径
    const minY = Math.min(start.y, end.y);
    const maxY = Math.max(start.y, end.y);
    for (let y = minY + 1; y < maxY; y++) {
      if (board[y][start.x]) return null;
    }
    return [
      { x: start.x, y: start.y },
      { x: end.x, y: end.y }
    ];
  } else if (start.y === end.y) {
    // 水平路径
    const minX = Math.min(start.x, end.x);
    const maxX = Math.max(start.x, end.x);
    for (let x = minX + 1; x < maxX; x++) {
      if (board[start.y][x]) return null;
    }
    return [
      { x: start.x, y: start.y },
      { x: end.x, y: end.y }
    ];
  }
  return null;
}

// 获取一个转弯的路径点
function getOneCornerPath(start: Position, end: Position, board: boolean[][]): PathPoint[] | null {
  // 尝试两个可能的转弯点
  const corner1 = { x: start.x, y: end.y };
  const corner2 = { x: end.x, y: start.y };
  
  // 检查转弯点1
  if (!board[corner1.y][corner1.x]) {
    if (isDirectPath(start, corner1, board) && isDirectPath(corner1, end, board)) {
      return [
        { x: start.x, y: start.y },
        { x: corner1.x, y: corner1.y },
        { x: end.x, y: end.y }
      ];
    }
  }
  
  // 检查转弯点2
  if (!board[corner2.y][corner2.x]) {
    if (isDirectPath(start, corner2, board) && isDirectPath(corner2, end, board)) {
      return [
        { x: start.x, y: start.y },
        { x: corner2.x, y: corner2.y },
        { x: end.x, y: end.y }
      ];
    }
  }
  
  return null;
}

// 获取两个转弯的路径点
function getTwoCornerPath(start: Position, end: Position, board: boolean[][]): PathPoint[] | null {
  const height = board.length;
  const width = board[0].length;
  
  // 尝试水平延伸
  for (let x = 0; x < width; x++) {
    if (x !== start.x && x !== end.x) {
      const mid1 = { x, y: start.y };
      const mid2 = { x, y: end.y };
      
      if (!board[mid1.y][mid1.x] && !board[mid2.y][mid2.x]) {
        if (
          isDirectPath(start, mid1, board) &&
          isDirectPath(mid1, mid2, board) &&
          isDirectPath(mid2, end, board)
        ) {
          return [
            { x: start.x, y: start.y },
            { x: mid1.x, y: mid1.y },
            { x: mid2.x, y: mid2.y },
            { x: end.x, y: end.y }
          ];
        }
      }
    }
  }
  
  // 尝试垂直延伸
  for (let y = 0; y < height; y++) {
    if (y !== start.y && y !== end.y) {
      const mid1 = { x: start.x, y };
      const mid2 = { x: end.x, y };
      
      if (!board[mid1.y][mid1.x] && !board[mid2.y][mid2.x]) {
        if (
          isDirectPath(start, mid1, board) &&
          isDirectPath(mid1, mid2, board) &&
          isDirectPath(mid2, end, board)
        ) {
          return [
            { x: start.x, y: start.y },
            { x: mid1.x, y: mid1.y },
            { x: mid2.x, y: mid2.y },
            { x: end.x, y: end.y }
          ];
        }
      }
    }
  }
  
  return null;
}

// 检查直接路径
function isDirectPath(start: Position, end: Position, board: boolean[][]): boolean {
  if (start.x === end.x) {
    // 垂直路径
    const minY = Math.min(start.y, end.y);
    const maxY = Math.max(start.y, end.y);
    for (let y = minY + 1; y < maxY; y++) {
      if (board[y][start.x]) return false;
    }
    return true;
  } else if (start.y === end.y) {
    // 水平路径
    const minX = Math.min(start.x, end.x);
    const maxX = Math.max(start.x, end.x);
    for (let x = minX + 1; x < maxX; x++) {
      if (board[start.y][x]) return false;
    }
    return true;
  }
  return false;
}

// 检查一个转弯的路径
function isOneCornerPath(start: Position, end: Position, board: boolean[][]): boolean {
  // 尝试两个可能的转弯点
  const corner1 = { x: start.x, y: end.y };
  const corner2 = { x: end.x, y: start.y };
  
  // 检查转弯点1
  if (!board[corner1.y][corner1.x]) {
    if (isDirectPath(start, corner1, board) && isDirectPath(corner1, end, board)) {
      return true;
    }
  }
  
  // 检查转弯点2
  if (!board[corner2.y][corner2.x]) {
    if (isDirectPath(start, corner2, board) && isDirectPath(corner2, end, board)) {
      return true;
    }
  }
  
  return false;
}

// 检查两个转弯的路径
function isTwoCornerPath(start: Position, end: Position, board: boolean[][]): boolean {
  const height = board.length;
  const width = board[0].length;
  
  // 尝试水平延伸
  for (let x = 0; x < width; x++) {
    if (x !== start.x && x !== end.x) {
      const mid1 = { x, y: start.y };
      const mid2 = { x, y: end.y };
      
      if (!board[mid1.y][mid1.x] && !board[mid2.y][mid2.x]) {
        if (
          isDirectPath(start, mid1, board) &&
          isDirectPath(mid1, mid2, board) &&
          isDirectPath(mid2, end, board)
        ) {
          return true;
        }
      }
    }
  }
  
  // 尝试垂直延伸
  for (let y = 0; y < height; y++) {
    if (y !== start.y && y !== end.y) {
      const mid1 = { x: start.x, y };
      const mid2 = { x: end.x, y };
      
      if (!board[mid1.y][mid1.x] && !board[mid2.y][mid2.x]) {
        if (
          isDirectPath(start, mid1, board) &&
          isDirectPath(mid1, mid2, board) &&
          isDirectPath(mid2, end, board)
        ) {
          return true;
        }
      }
    }
  }
  
  return false;
}

// 获取提示（找到一对可以消除的方块）
export function getHint(tiles: GameTile[]): [GameTile, GameTile] | null {
  const availableTiles = tiles.filter(tile => !tile.isMatched);
  
  for (let i = 0; i < availableTiles.length; i++) {
    for (let j = i + 1; j < availableTiles.length; j++) {
      const tile1 = availableTiles[i];
      const tile2 = availableTiles[j];
      
      if (canConnect(tile1, tile2, tiles)) {
        return [tile1, tile2];
      }
    }
  }
  
  return null;
}

// 检查游戏是否结束
export function isGameComplete(tiles: GameTile[]): boolean {
  return tiles.every(tile => tile.isMatched);
}

// 检查是否还有可消除的方块
export function hasAvailableMoves(tiles: GameTile[]): boolean {
  return getHint(tiles) !== null;
}