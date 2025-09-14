import { GameTile, Position, PathPoint, LevelConfig, GameTheme, GameStyle } from '@/types/game';

// 游戏主题配置
export const GAME_THEMES: Record<string, GameTheme> = {
  animals: {
    name: '可爱动物',
    images: [
      'https://miaoda-site-img.cdn.bcebos.com/dc910911-66b0-44fc-90a7-4055558f1a59/images/291ddb92-911d-11f0-8500-dacf15c4e777_0.jpg', // 小猫
      'https://miaoda-site-img.cdn.bcebos.com/f4e3aa90-6231-4c0f-8b58-ff6b47e7daef/images/28faf6c2-911d-11f0-814b-627aacd6fc83_0.jpg', // 小狗
      'https://miaoda-site-img.cdn.bcebos.com/5799fa21-c592-434c-a8f7-4e54469c03e2/images/2c0130f2-911d-11f0-a567-1ea3ef713798_0.jpg', // 兔子
      'https://miaoda-site-img.cdn.bcebos.com/42cd9c1b-384f-491a-811f-8440cb586409/images/2af18806-911d-11f0-814b-627aacd6fc83_0.jpg', // 熊猫
      'https://miaoda-site-img.cdn.bcebos.com/3e532dd9-db66-468b-87a3-b6b85e824f7d/images/2b4384d0-911d-11f0-8500-dacf15c4e777_0.jpg', // 小鸟
      'https://miaoda-site-img.cdn.bcebos.com/65be3e7d-9b4d-48c2-9606-b36d7cb508b3/images/2c507ac2-911d-11f0-814b-627aacd6fc83_0.jpg', // 小鱼
      'https://miaoda-site-img.cdn.bcebos.com/1684741e-6396-4c06-84b8-d0bd264b6284/images/2c9c2d64-911d-11f0-8500-dacf15c4e777_0.jpg', // 蝴蝶
      'https://miaoda-site-img.cdn.bcebos.com/34af5695-7ef2-4e8c-90ae-5428e62de0fc/images/2d46e0a6-911d-11f0-a567-1ea3ef713798_0.jpg', // 小象
    ],
    background: 'https://miaoda-site-img.cdn.bcebos.com/4e6fcde5-8d5f-42f4-9567-076bb0193426/images/cb1fd6f8-9135-11f0-bc5f-be96d847c82a_0.jpg'
  },
  fruits: {
    name: '新鲜水果',
    images: [
      'https://miaoda-site-img.cdn.bcebos.com/33f4b0e1-bd22-4b9f-81d5-bbf5c8c173e9/images/c42b2280-9135-11f0-842d-22ca35a46c75_0.jpg', // 苹果
      'https://miaoda-site-img.cdn.bcebos.com/c7dbe102-f7ba-438f-a460-5550a23945e9/images/c845e8a0-9135-11f0-a567-1ea3ef713798_0.jpg', // 香蕉
      'https://miaoda-site-img.cdn.bcebos.com/dc910911-66b0-44fc-90a7-4055558f1a59/images/291ddb92-911d-11f0-8500-dacf15c4e777_0.jpg', // 橙子
      'https://miaoda-site-img.cdn.bcebos.com/f4e3aa90-6231-4c0f-8b58-ff6b47e7daef/images/28faf6c2-911d-11f0-814b-627aacd6fc83_0.jpg', // 草莓
      'https://miaoda-site-img.cdn.bcebos.com/5799fa21-c592-434c-a8f7-4e54469c03e2/images/2c0130f2-911d-11f0-a567-1ea3ef713798_0.jpg', // 葡萄
      'https://miaoda-site-img.cdn.bcebos.com/42cd9c1b-384f-491a-811f-8440cb586409/images/2af18806-911d-11f0-814b-627aacd6fc83_0.jpg', // 西瓜
      'https://miaoda-site-img.cdn.bcebos.com/3e532dd9-db66-468b-87a3-b6b85e824f7d/images/2b4384d0-911d-11f0-8500-dacf15c4e777_0.jpg', // 菠萝
    ],
    background: 'https://miaoda-site-img.cdn.bcebos.com/4e6fcde5-8d5f-42f4-9567-076bb0193426/images/cb1fd6f8-9135-11f0-bc5f-be96d847c82a_0.jpg'
  },
  electronics: {
    name: '电子产品',
    images: [
      'https://miaoda-site-img.cdn.bcebos.com/a9444b99-5517-4772-9713-d62bdb20a0b0/images/c403125e-9135-11f0-bc5f-be96d847c82a_0.jpg', // 手机
      'https://miaoda-site-img.cdn.bcebos.com/33f4b0e1-bd22-4b9f-81d5-bbf5c8c173e9/images/c42b2280-9135-11f0-842d-22ca35a46c75_0.jpg', // 电脑
      'https://miaoda-site-img.cdn.bcebos.com/c7dbe102-f7ba-438f-a460-5550a23945e9/images/c845e8a0-9135-11f0-a567-1ea3ef713798_0.jpg', // 平板
      'https://miaoda-site-img.cdn.bcebos.com/dc910911-66b0-44fc-90a7-4055558f1a59/images/291ddb92-911d-11f0-8500-dacf15c4e777_0.jpg', // 耳机
      'https://miaoda-site-img.cdn.bcebos.com/f4e3aa90-6231-4c0f-8b58-ff6b47e7daef/images/28faf6c2-911d-11f0-814b-627aacd6fc83_0.jpg', // 相机
      'https://miaoda-site-img.cdn.bcebos.com/5799fa21-c592-434c-a8f7-4e54469c03e2/images/2c0130f2-911d-11f0-a567-1ea3ef713798_0.jpg', // 游戏机
    ],
    background: 'https://miaoda-site-img.cdn.bcebos.com/11e81fff-9816-4d72-98ea-bcb052d3a942/images/cda1a4ec-9135-11f0-842d-22ca35a46c75_0.jpg'
  },
  vehicles: {
    name: '交通工具',
    images: [
      'https://miaoda-site-img.cdn.bcebos.com/0cada813-6b7d-4f95-8fec-cd1ab456c604/images/c5565ab2-9135-11f0-bc5f-be96d847c82a_0.jpg', // 汽车
      'https://miaoda-site-img.cdn.bcebos.com/a9444b99-5517-4772-9713-d62bdb20a0b0/images/c403125e-9135-11f0-bc5f-be96d847c82a_0.jpg', // 飞机
      'https://miaoda-site-img.cdn.bcebos.com/33f4b0e1-bd22-4b9f-81d5-bbf5c8c173e9/images/c42b2280-9135-11f0-842d-22ca35a46c75_0.jpg', // 火车
      'https://miaoda-site-img.cdn.bcebos.com/c7dbe102-f7ba-438f-a460-5550a23945e9/images/c845e8a0-9135-11f0-a567-1ea3ef713798_0.jpg', // 轮船
      'https://miaoda-site-img.cdn.bcebos.com/dc910911-66b0-44fc-90a7-4055558f1a59/images/291ddb92-911d-11f0-8500-dacf15c4e777_0.jpg', // 自行车
      'https://miaoda-site-img.cdn.bcebos.com/f4e3aa90-6231-4c0f-8b58-ff6b47e7daef/images/28faf6c2-911d-11f0-814b-627aacd6fc83_0.jpg', // 摩托车
    ],
    background: 'https://miaoda-site-img.cdn.bcebos.com/106515cb-320f-4997-8e4a-0b3da85ccd9c/images/cc4349b6-9135-11f0-842d-22ca35a46c75_0.jpg'
  },
  sports: {
    name: '运动项目',
    images: [
      'https://miaoda-site-img.cdn.bcebos.com/25e0b1ae-b678-4564-8331-b28f00301696/images/c61d8718-9135-11f0-842d-22ca35a46c75_0.jpg', // 足球
      'https://miaoda-site-img.cdn.bcebos.com/0cada813-6b7d-4f95-8fec-cd1ab456c604/images/c5565ab2-9135-11f0-bc5f-be96d847c82a_0.jpg', // 篮球
      'https://miaoda-site-img.cdn.bcebos.com/a9444b99-5517-4772-9713-d62bdb20a0b0/images/c403125e-9135-11f0-bc5f-be96d847c82a_0.jpg', // 网球
      'https://miaoda-site-img.cdn.bcebos.com/33f4b0e1-bd22-4b9f-81d5-bbf5c8c173e9/images/c42b2280-9135-11f0-842d-22ca35a46c75_0.jpg', // 乒乓球
      'https://miaoda-site-img.cdn.bcebos.com/c7dbe102-f7ba-438f-a460-5550a23945e9/images/c845e8a0-9135-11f0-a567-1ea3ef713798_0.jpg', // 羽毛球
      'https://miaoda-site-img.cdn.bcebos.com/dc910911-66b0-44fc-90a7-4055558f1a59/images/291ddb92-911d-11f0-8500-dacf15c4e777_0.jpg', // 游泳
    ],
    background: 'https://miaoda-img.cdn.bcebos.com/img/corpus/650d01d97f0149469084620641db6443.jpg'
  }
};

// 游戏风格配置
export const GAME_STYLES: Record<string, GameStyle> = {
  cartoon: {
    name: '卡通风格',
    cardStyle: 'rounded-xl shadow-lg border-4 border-white',
    effectStyle: 'explode'
  },
  pixel: {
    name: '像素风格',
    cardStyle: 'rounded-none border-2 border-black pixelated',
    effectStyle: 'shatter'
  },
  budapest: {
    name: '布达佩斯风格',
    cardStyle: 'rounded-lg shadow-md border-2 border-amber-300',
    effectStyle: 'fade'
  },
  chinese: {
    name: '古风',
    cardStyle: 'rounded-lg shadow-lg border-2 border-red-600',
    effectStyle: 'smoke'
  },
  handdrawn: {
    name: '手绘风格',
    cardStyle: 'rounded-2xl shadow-xl border-4 border-gray-300',
    effectStyle: 'fade'
  }
};

// 生成5个关卡配置
export function generateLevelConfigs(): LevelConfig[] {
  const levels: LevelConfig[] = [
    // 第1关 - 可爱动物 + 卡通风格 (5种类型)
    {
      level: 1,
      boardWidth: 4,
      boardHeight: 4,
      timeLimit: 180,
      theme: GAME_THEMES.animals,
      style: GAME_STYLES.cartoon,
    },
    // 第2关 - 新鲜水果 + 卡通风格 (6种类型)
    {
      level: 2,
      boardWidth: 6,
      boardHeight: 4,
      timeLimit: 200,
      theme: GAME_THEMES.fruits,
      style: GAME_STYLES.cartoon,
    },
    // 第3关 - 电子产品 + 像素风格 (6种类型)
    {
      level: 3,
      boardWidth: 6,
      boardHeight: 6,
      timeLimit: 220,
      theme: GAME_THEMES.electronics,
      style: GAME_STYLES.pixel,
    },
    // 第4关 - 交通工具 + 布达佩斯风格 (6种类型)
    {
      level: 4,
      boardWidth: 8,
      boardHeight: 6,
      timeLimit: 240,
      theme: GAME_THEMES.vehicles,
      style: GAME_STYLES.budapest,
      shuffleInterval: 60,
    },
    // 第5关 - 运动项目 + 中国古风 (6种类型)
    {
      level: 5,
      boardWidth: 8,
      boardHeight: 8,
      timeLimit: 300,
      theme: GAME_THEMES.sports,
      style: GAME_STYLES.chinese,
      shuffleInterval: 45,
      movingTiles: true,
    }
  ];
  
  return levels;
}

// 获取关卡配置
export function getLevelConfig(level: number): LevelConfig {
  const configs = generateLevelConfigs();
  return configs[level - 1] || configs[0];
}

// 游戏配置
export const GAME_CONFIG = {
  POINTS_PER_MATCH: 100,
  TIME_BONUS: 10,
};

// 生成游戏棋盘
export function generateGameBoard(levelConfig: LevelConfig): GameTile[] {
  const tiles: GameTile[] = [];
  const totalTiles = levelConfig.boardWidth * levelConfig.boardHeight;
  
  // 确保总方块数为偶数
  if (totalTiles % 2 !== 0) {
    throw new Error('棋盘总方块数必须为偶数');
  }
  
  const pairsNeeded = totalTiles / 2;
  const availableImages = levelConfig.theme.images;
  
  // 确保至少有5种不同的图案类型，且不超过可用图案数量
  const maxTypes = Math.min(availableImages.length, pairsNeeded);
  const minTypes = Math.max(5, Math.min(pairsNeeded, maxTypes));
  
  // 生成严格配对的数据
  const tilesData: Array<{ type: number; image: string }> = [];
  
  // 计算每种类型需要多少对
  const pairsPerType = Math.floor(pairsNeeded / minTypes);
  const extraPairs = pairsNeeded % minTypes;
  
  // 为每种类型分配对数
  for (let i = 0; i < minTypes; i++) {
    const type = i;
    const image = availableImages[type];
    const pairsForThisType = pairsPerType + (i < extraPairs ? 1 : 0);
    
    // 为这种类型添加指定数量的对
    for (let j = 0; j < pairsForThisType; j++) {
      tilesData.push({ type, image });
      tilesData.push({ type, image });
    }
  }
  
  // 验证数据完整性
  console.log('生成的卡片数据:', tilesData.length, '应该等于:', totalTiles);
  console.log('类型分布:', tilesData.reduce((acc, tile) => {
    acc[tile.type] = (acc[tile.type] || 0) + 1;
    return acc;
  }, {} as Record<number, number>));
  
  // 打乱数组
  shuffleArray(tilesData);
  
  // 创建游戏方块
  let index = 0;
  for (let y = 0; y < levelConfig.boardHeight; y++) {
    for (let x = 0; x < levelConfig.boardWidth; x++) {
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
  
  // 验证生成的方块配对情况
  const typeCount = tiles.reduce((acc, tile) => {
    acc[tile.type] = (acc[tile.type] || 0) + 1;
    return acc;
  }, {} as Record<number, number>);
  
  // 检查是否所有类型都是偶数个
  for (const [type, count] of Object.entries(typeCount)) {
    if (count % 2 !== 0) {
      console.error(`类型 ${type} 的数量不是偶数: ${count}`);
      throw new Error(`类型 ${type} 的数量不是偶数`);
    }
  }
  
  console.log('最终类型分布:', typeCount);
  return tiles;
}

// 打乱棋盘
export function shuffleBoard(tiles: GameTile[], levelConfig: LevelConfig): GameTile[] {
  const availableTiles = tiles.filter(tile => !tile.isMatched);
  
  // 提取可用方块的数据
  const tilesData = availableTiles.map(tile => ({
    type: tile.type,
    image: tile.image
  }));
  
  // 打乱数据
  shuffleArray(tilesData);
  
  // 重新分配到位置
  const newTiles: GameTile[] = [];
  let dataIndex = 0;
  
  for (let y = 0; y < levelConfig.boardHeight; y++) {
    for (let x = 0; x < levelConfig.boardWidth; x++) {
      const existingTile = tiles.find(t => t.x === x && t.y === y);
      
      if (existingTile?.isMatched) {
        // 保持已匹配的方块
        newTiles.push(existingTile);
      } else if (dataIndex < tilesData.length) {
        // 分配新的数据
        const tileData = tilesData[dataIndex];
        newTiles.push({
          id: `${x}-${y}`,
          type: tileData.type,
          image: tileData.image,
          x,
          y,
          isSelected: false,
          isMatched: false,
        });
        dataIndex++;
      }
    }
  }
  
  return newTiles;
}

// 打乱数组
function shuffleArray<T>(array: T[]): void {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// 检查两个方块是否可以连接并返回路径
export function canConnect(tile1: GameTile, tile2: GameTile, tiles: GameTile[], levelConfig: LevelConfig): boolean | PathPoint[] {
  if (tile1.type !== tile2.type || tile1.id === tile2.id) {
    return false;
  }
  
  // 创建棋盘状态数组
  const board: boolean[][] = Array(levelConfig.boardHeight)
    .fill(null)
    .map(() => Array(levelConfig.boardWidth).fill(false));
  
  // 标记未匹配的方块为阻挡
  tiles.forEach(tile => {
    if (!tile.isMatched && tile.id !== tile1.id && tile.id !== tile2.id) {
      board[tile.y][tile.x] = true;
    }
  });
  
  const start = { x: tile1.x, y: tile1.y };
  const end = { x: tile2.x, y: tile2.y };
  
  // 1. 检查直接连接（包括相邻）
  const directPath = findDirectPath(start, end, board, levelConfig);
  if (directPath) {
    return directPath;
  }
  
  // 2. 检查一个转弯的连接
  const oneCornerPath = findOneCornerPath(start, end, board, levelConfig);
  if (oneCornerPath) {
    return oneCornerPath;
  }
  
  // 3. 检查两个转弯的连接（包括外围连接）
  const twoCornerPath = findTwoCornerPath(start, end, board, levelConfig);
  if (twoCornerPath) {
    return twoCornerPath;
  }
  
  return false;
}

// 使用BFS算法寻找路径
function findPathWithBFS(start: Position, end: Position, board: boolean[][]): PathPoint[] | null {
  const height = board.length;
  const width = board[0].length;
  
  // BFS队列，每个元素包含位置和路径
  const queue: Array<{ pos: Position; path: PathPoint[] }> = [
    { pos: start, path: [start] }
  ];
  
  const visited = new Set<string>();
  visited.add(`${start.x},${start.y}`);
  
  const directions = [
    { x: 0, y: 1 },  // 下
    { x: 0, y: -1 }, // 上
    { x: 1, y: 0 },  // 右
    { x: -1, y: 0 }  // 左
  ];
  
  while (queue.length > 0) {
    const current = queue.shift()!;
    const { pos, path } = current;
    
    // 如果到达目标点
    if (pos.x === end.x && pos.y === end.y) {
      return path;
    }
    
    // 如果路径太长，跳过（最多允许4个点，即2个转弯）
    if (path.length > 4) {
      continue;
    }
    
    // 探索四个方向
    for (const dir of directions) {
      let newX = pos.x + dir.x;
      let newY = pos.y + dir.y;
      
      // 沿着当前方向一直走到边界或遇到障碍物
      const linePoints: PathPoint[] = [];
      
      while (newX >= 0 && newX < width && newY >= 0 && newY < height) {
        const key = `${newX},${newY}`;
        
        // 如果遇到障碍物，停止
        if (board[newY][newX]) {
          break;
        }
        
        // 如果是目标点，直接返回路径
        if (newX === end.x && newY === end.y) {
          return [...path, { x: newX, y: newY }];
        }
        
        // 如果没有访问过这个点
        if (!visited.has(key)) {
          visited.add(key);
          linePoints.push({ x: newX, y: newY });
        }
        
        newX += dir.x;
        newY += dir.y;
      }
      
      // 将这条线上的所有点加入队列
      for (const point of linePoints) {
        queue.push({
          pos: point,
          path: [...path, point]
        });
      }
    }
  }
  
  return null;
}

// 计算路径的转弯次数
function countTurns(path: PathPoint[]): number {
  if (path.length <= 2) return 0;
  
  let turns = 0;
  let currentDirection: 'horizontal' | 'vertical' | null = null;
  
  for (let i = 1; i < path.length; i++) {
    const prev = path[i - 1];
    const curr = path[i];
    
    let direction: 'horizontal' | 'vertical';
    if (prev.x === curr.x) {
      direction = 'vertical';
    } else {
      direction = 'horizontal';
    }
    
    if (currentDirection && currentDirection !== direction) {
      turns++;
    }
    
    currentDirection = direction;
  }
  
  return turns;
}

// 检查直接连接（水平或垂直，包括相邻）
function findDirectPath(start: Position, end: Position, board: boolean[][], levelConfig: LevelConfig): PathPoint[] | null {
  // 检查是否在同一行或同一列
  if (start.x === end.x) {
    // 垂直连接
    const minY = Math.min(start.y, end.y);
    const maxY = Math.max(start.y, end.y);
    
    // 检查路径是否畅通
    let blocked = false;
    for (let y = minY + 1; y < maxY; y++) {
      if (board[y][start.x]) {
        blocked = true;
        break;
      }
    }
    
    if (!blocked) {
      return [start, end];
    }
  } else if (start.y === end.y) {
    // 水平连接
    const minX = Math.min(start.x, end.x);
    const maxX = Math.max(start.x, end.x);
    
    // 检查路径是否畅通
    let blocked = false;
    for (let x = minX + 1; x < maxX; x++) {
      if (board[start.y][x]) {
        blocked = true;
        break;
      }
    }
    
    if (!blocked) {
      return [start, end];
    }
  }
  
  return null;
}

// 检查一个转弯的连接
function findOneCornerPath(start: Position, end: Position, board: boolean[][], levelConfig: LevelConfig): PathPoint[] | null {
  // 尝试两个可能的转弯点
  const corner1 = { x: start.x, y: end.y };
  const corner2 = { x: end.x, y: start.y };
  
  // 检查转弯点1 (start.x, end.y)
  if (isValidPosition(corner1, board) && !board[corner1.y][corner1.x]) {
    const path1 = findDirectPath(start, corner1, board, levelConfig);
    const path2 = findDirectPath(corner1, end, board, levelConfig);
    if (path1 && path2) {
      return [start, corner1, end];
    }
  }
  
  // 检查转弯点2 (end.x, start.y)
  if (isValidPosition(corner2, board) && !board[corner2.y][corner2.x]) {
    const path1 = findDirectPath(start, corner2, board, levelConfig);
    const path2 = findDirectPath(corner2, end, board, levelConfig);
    if (path1 && path2) {
      return [start, corner2, end];
    }
  }
  
  return null;
}

// 检查两个转弯的连接（包括外围连接）
function findTwoCornerPath(start: Position, end: Position, board: boolean[][], levelConfig: LevelConfig): PathPoint[] | null {
  const height = board.length;
  const width = board[0].length;
  
  // 尝试通过水平线连接
  for (let x = -1; x <= width; x++) {
    const mid1 = { x, y: start.y };
    const mid2 = { x, y: end.y };
    
    // 检查中间点是否有效且无阻挡
    if (isValidExtendedPosition(mid1, board) && isValidExtendedPosition(mid2, board)) {
      const path1 = findExtendedDirectPath(start, mid1, board);
      const path2 = findExtendedDirectPath(mid1, mid2, board);
      const path3 = findExtendedDirectPath(mid2, end, board);
      
      if (path1 && path2 && path3) {
        return [start, mid1, mid2, end];
      }
    }
  }
  
  // 尝试通过垂直线连接
  for (let y = -1; y <= height; y++) {
    const mid1 = { x: start.x, y };
    const mid2 = { x: end.x, y };
    
    // 检查中间点是否有效且无阻挡
    if (isValidExtendedPosition(mid1, board) && isValidExtendedPosition(mid2, board)) {
      const path1 = findExtendedDirectPath(start, mid1, board);
      const path2 = findExtendedDirectPath(mid1, mid2, board);
      const path3 = findExtendedDirectPath(mid2, end, board);
      
      if (path1 && path2 && path3) {
        return [start, mid1, mid2, end];
      }
    }
  }
  
  return null;
}

// 检查位置是否在棋盘内
function isValidPosition(pos: Position, board: boolean[][]): boolean {
  return pos.x >= 0 && pos.x < board[0].length && pos.y >= 0 && pos.y < board.length;
}

// 检查扩展位置是否有效（包括外围）
function isValidExtendedPosition(pos: Position, board: boolean[][]): boolean {
  const height = board.length;
  const width = board[0].length;
  
  // 外围位置总是有效的
  if (pos.x === -1 || pos.x === width || pos.y === -1 || pos.y === height) {
    return true;
  }
  
  // 内部位置需要检查是否被阻挡
  return isValidPosition(pos, board) && !board[pos.y][pos.x];
}

// 扩展的直接路径查找（支持外围）
function findExtendedDirectPath(start: Position, end: Position, board: boolean[][]): PathPoint[] | null {
  const height = board.length;
  const width = board[0].length;
  
  if (start.x === end.x) {
    // 垂直路径
    const minY = Math.min(start.y, end.y);
    const maxY = Math.max(start.y, end.y);
    
    for (let y = minY + 1; y < maxY; y++) {
      // 如果在棋盘内且被阻挡，则路径不通
      if (y >= 0 && y < height && start.x >= 0 && start.x < width && board[y][start.x]) {
        return null;
      }
    }
    return [start, end];
  } else if (start.y === end.y) {
    // 水平路径
    const minX = Math.min(start.x, end.x);
    const maxX = Math.max(start.x, end.x);
    
    for (let x = minX + 1; x < maxX; x++) {
      // 如果在棋盘内且被阻挡，则路径不通
      if (x >= 0 && x < width && start.y >= 0 && start.y < height && board[start.y][x]) {
        return null;
      }
    }
    return [start, end];
  }
  
  return null;
}

// 获取提示（找到一对可以消除的方块）
export function getHint(tiles: GameTile[], levelConfig: LevelConfig): [GameTile, GameTile] | null {
  const availableTiles = tiles.filter(tile => !tile.isMatched);
  
  for (let i = 0; i < availableTiles.length; i++) {
    for (let j = i + 1; j < availableTiles.length; j++) {
      const tile1 = availableTiles[i];
      const tile2 = availableTiles[j];
      
      if (canConnect(tile1, tile2, tiles, levelConfig)) {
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
export function hasAvailableMoves(tiles: GameTile[], levelConfig: LevelConfig): boolean {
  return getHint(tiles, levelConfig) !== null;
}