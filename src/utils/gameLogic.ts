import { GameTile, Position, PathPoint, LevelConfig, GameTheme, GameStyle, Obstacle, PowerUp, LevelObjective } from '@/types/game';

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
      'https://miaoda-site-img.cdn.bcebos.com/42cd9c1b-384f-491a-811f-8440cb586409/images/2af18806-911d-11f0-814b-627aacd6fc83_0.jpg', // 智能手表
      'https://miaoda-site-img.cdn.bcebos.com/3e532dd9-db66-468b-87a3-b6b85e824f7d/images/2b4384d0-911d-11f0-8500-dacf15c4e777_0.jpg', // 音响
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
      'https://miaoda-site-img.cdn.bcebos.com/5799fa21-c592-434c-a8f7-4e54469c03e2/images/2c0130f2-911d-11f0-a567-1ea3ef713798_0.jpg', // 公交车
      'https://miaoda-site-img.cdn.bcebos.com/42cd9c1b-384f-491a-811f-8440cb586409/images/2af18806-911d-11f0-814b-627aacd6fc83_0.jpg', // 卡车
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
      'https://miaoda-site-img.cdn.bcebos.com/f4e3aa90-6231-4c0f-8b58-ff6b47e7daef/images/28faf6c2-911d-11f0-814b-627aacd6fc83_0.jpg', // 跑步
      'https://miaoda-site-img.cdn.bcebos.com/5799fa21-c592-434c-a8f7-4e54469c03e2/images/2c0130f2-911d-11f0-a567-1ea3ef713798_0.jpg', // 健身
    ],
    background: 'https://miaoda-img.cdn.bcebos.com/img/corpus/650d01d97f0149469084620641db6443.jpg'
  },
  gems: {
    name: '宝石珠宝',
    images: [
      'https://miaoda-site-img.cdn.bcebos.com/25e0b1ae-b678-4564-8331-b28f00301696/images/c61d8718-9135-11f0-842d-22ca35a46c75_0.jpg', // 钻石
      'https://miaoda-site-img.cdn.bcebos.com/0cada813-6b7d-4f95-8fec-cd1ab456c604/images/c5565ab2-9135-11f0-bc5f-be96d847c82a_0.jpg', // 红宝石
      'https://miaoda-site-img.cdn.bcebos.com/a9444b99-5517-4772-9713-d62bdb20a0b0/images/c403125e-9135-11f0-bc5f-be96d847c82a_0.jpg', // 蓝宝石
      'https://miaoda-site-img.cdn.bcebos.com/33f4b0e1-bd22-4b9f-81d5-bbf5c8c173e9/images/c42b2280-9135-11f0-842d-22ca35a46c75_0.jpg', // 绿宝石
      'https://miaoda-site-img.cdn.bcebos.com/c7dbe102-f7ba-438f-a460-5550a23945e9/images/c845e8a0-9135-11f0-a567-1ea3ef713798_0.jpg', // 紫水晶
      'https://miaoda-site-img.cdn.bcebos.com/dc910911-66b0-44fc-90a7-4055558f1a59/images/291ddb92-911d-11f0-8500-dacf15c4e777_0.jpg', // 黄水晶
      'https://miaoda-site-img.cdn.bcebos.com/f4e3aa90-6231-4c0f-8b58-ff6b47e7daef/images/28faf6c2-911d-11f0-814b-627aacd6fc83_0.jpg', // 珍珠
      'https://miaoda-site-img.cdn.bcebos.com/5799fa21-c592-434c-a8f7-4e54469c03e2/images/2c0130f2-911d-11f0-a567-1ea3ef713798_0.jpg', // 玉石
    ],
    background: 'https://miaoda-site-img.cdn.bcebos.com/8e53f0c0-6fa1-4fcc-ad52-1044df635e3c/images/cc6a3242-9135-11f0-bc5f-be96d847c82a_0.jpg'
  },
  flowers: {
    name: '美丽花朵',
    images: [
      'https://miaoda-site-img.cdn.bcebos.com/25e0b1ae-b678-4564-8331-b28f00301696/images/c61d8718-9135-11f0-842d-22ca35a46c75_0.jpg', // 玫瑰
      'https://miaoda-site-img.cdn.bcebos.com/0cada813-6b7d-4f95-8fec-cd1ab456c604/images/c5565ab2-9135-11f0-bc5f-be96d847c82a_0.jpg', // 郁金香
      'https://miaoda-site-img.cdn.bcebos.com/a9444b99-5517-4772-9713-d62bdb20a0b0/images/c403125e-9135-11f0-bc5f-be96d847c82a_0.jpg', // 向日葵
      'https://miaoda-site-img.cdn.bcebos.com/33f4b0e1-bd22-4b9f-81d5-bbf5c8c173e9/images/c42b2280-9135-11f0-842d-22ca35a46c75_0.jpg', // 百合
      'https://miaoda-site-img.cdn.bcebos.com/c7dbe102-f7ba-438f-a460-5550a23945e9/images/c845e8a0-9135-11f0-a567-1ea3ef713798_0.jpg', // 康乃馨
      'https://miaoda-site-img.cdn.bcebos.com/dc910911-66b0-44fc-90a7-4055558f1a59/images/291ddb92-911d-11f0-8500-dacf15c4e777_0.jpg', // 茉莉花
      'https://miaoda-site-img.cdn.bcebos.com/f4e3aa90-6231-4c0f-8b58-ff6b47e7daef/images/28faf6c2-911d-11f0-814b-627aacd6fc83_0.jpg', // 樱花
      'https://miaoda-site-img.cdn.bcebos.com/5799fa21-c592-434c-a8f7-4e54469c03e2/images/2c0130f2-911d-11f0-a567-1ea3ef713798_0.jpg', // 牡丹
    ],
    background: 'https://miaoda-site-img.cdn.bcebos.com/4e6fcde5-8d5f-42f4-9567-076bb0193426/images/cb1fd6f8-9135-11f0-bc5f-be96d847c82a_0.jpg'
  },
  space: {
    name: '太空探索',
    images: [
      'https://miaoda-site-img.cdn.bcebos.com/25e0b1ae-b678-4564-8331-b28f00301696/images/c61d8718-9135-11f0-842d-22ca35a46c75_0.jpg', // 火箭
      'https://miaoda-site-img.cdn.bcebos.com/0cada813-6b7d-4f95-8fec-cd1ab456c604/images/c5565ab2-9135-11f0-bc5f-be96d847c82a_0.jpg', // 卫星
      'https://miaoda-site-img.cdn.bcebos.com/a9444b99-5517-4772-9713-d62bdb20a0b0/images/c403125e-9135-11f0-bc5f-be96d847c82a_0.jpg', // 宇航员
      'https://miaoda-site-img.cdn.bcebos.com/33f4b0e1-bd22-4b9f-81d5-bbf5c8c173e9/images/c42b2280-9135-11f0-842d-22ca35a46c75_0.jpg', // 星球
      'https://miaoda-site-img.cdn.bcebos.com/c7dbe102-f7ba-438f-a460-5550a23945e9/images/c845e8a0-9135-11f0-a567-1ea3ef713798_0.jpg', // 太阳
      'https://miaoda-site-img.cdn.bcebos.com/dc910911-66b0-44fc-90a7-4055558f1a59/images/291ddb92-911d-11f0-8500-dacf15c4e777_0.jpg', // 月亮
      'https://miaoda-site-img.cdn.bcebos.com/f4e3aa90-6231-4c0f-8b58-ff6b47e7daef/images/28faf6c2-911d-11f0-814b-627aacd6fc83_0.jpg', // 星星
      'https://miaoda-site-img.cdn.bcebos.com/5799fa21-c592-434c-a8f7-4e54469c03e2/images/2c0130f2-911d-11f0-a567-1ea3ef713798_0.jpg', // UFO
    ],
    background: 'https://miaoda-site-img.cdn.bcebos.com/11e81fff-9816-4d72-98ea-bcb052d3a942/images/cda1a4ec-9135-11f0-842d-22ca35a46c75_0.jpg'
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
  elegant: {
    name: '优雅风格',
    cardStyle: 'rounded-lg shadow-md border-2 border-amber-300',
    effectStyle: 'fade'
  },
  chinese: {
    name: '古风',
    cardStyle: 'rounded-lg shadow-lg border-2 border-red-600',
    effectStyle: 'smoke'
  },
  modern: {
    name: '现代风格',
    cardStyle: 'rounded-2xl shadow-xl border-4 border-gray-300',
    effectStyle: 'fade'
  },
  crystal: {
    name: '水晶风格',
    cardStyle: 'rounded-lg shadow-2xl border-2 border-cyan-400',
    effectStyle: 'shatter'
  },
  nature: {
    name: '自然风格',
    cardStyle: 'rounded-xl shadow-lg border-3 border-green-400',
    effectStyle: 'fade'
  },
  space: {
    name: '科幻风格',
    cardStyle: 'rounded-lg shadow-xl border-2 border-purple-500',
    effectStyle: 'explode'
  }
};

// 生成10个关卡配置
export function generateLevelConfigs(): LevelConfig[] {
  const levels: LevelConfig[] = [
    // 第1关 - 可爱动物 + 卡通风格 (经典模式)
    {
      level: 1,
      boardWidth: 6,
      boardHeight: 6,
      timeLimit: 180,
      theme: GAME_THEMES.animals,
      style: GAME_STYLES.cartoon,
      minTileTypes: 5,
      objective: {
        type: 'classic',
        description: '消除所有动物卡片'
      },
      powerUps: [
        { type: 'hint', count: 3, maxCount: 3 },
        { type: 'shuffle', count: 2, maxCount: 2 }
      ]
    },
    // 第2关 - 新鲜水果 + 卡通风格 (经典模式)
    {
      level: 2,
      boardWidth: 8,
      boardHeight: 6,
      timeLimit: 200,
      theme: GAME_THEMES.fruits,
      style: GAME_STYLES.cartoon,
      minTileTypes: 6,
      objective: {
        type: 'classic',
        description: '消除所有水果卡片'
      },
      powerUps: [
        { type: 'hint', count: 3, maxCount: 3 },
        { type: 'shuffle', count: 2, maxCount: 2 }
      ]
    },
    // 第3关 - 电子产品 + 像素风格 (经典模式 + 障碍物)
    {
      level: 3,
      boardWidth: 8,
      boardHeight: 8,
      timeLimit: 220,
      theme: GAME_THEMES.electronics,
      style: GAME_STYLES.pixel,
      minTileTypes: 6,
      objective: {
        type: 'classic',
        description: '消除所有电子产品卡片'
      },
      obstacles: [
        { id: 'rock1', type: 'rock', x: 3, y: 3, health: 1, isDestructible: false },
        { id: 'rock2', type: 'rock', x: 4, y: 4, health: 1, isDestructible: false }
      ],
      powerUps: [
        { type: 'hint', count: 3, maxCount: 3 },
        { type: 'shuffle', count: 2, maxCount: 2 },
        { type: 'bomb', count: 1, maxCount: 1 }
      ]
    },
    // 第4关 - 交通工具 + 优雅风格 (收集模式)
    {
      level: 4,
      boardWidth: 8,
      boardHeight: 8,
      timeLimit: 240,
      theme: GAME_THEMES.vehicles,
      style: GAME_STYLES.elegant,
      minTileTypes: 7,
      shuffleInterval: 60,
      objective: {
        type: 'collect',
        description: '收集10个汽车图案',
        target: { tileType: 0, count: 10 }
      },
      obstacles: [
        { id: 'box1', type: 'box', x: 2, y: 2, health: 1, isDestructible: true },
        { id: 'box2', type: 'box', x: 5, y: 5, health: 1, isDestructible: true }
      ],
      powerUps: [
        { type: 'hint', count: 4, maxCount: 4 },
        { type: 'shuffle', count: 3, maxCount: 3 },
        { type: 'bomb', count: 2, maxCount: 2 }
      ]
    },
    // 第5关 - 运动项目 + 古风 (解谜模式)
    {
      level: 5,
      boardWidth: 10,
      boardHeight: 8,
      timeLimit: 300,
      theme: GAME_THEMES.sports,
      style: GAME_STYLES.chinese,
      minTileTypes: 7,
      shuffleInterval: 45,
      movingTiles: true,
      objective: {
        type: 'puzzle',
        description: '在30步内消除所有卡片',
        maxMoves: 30
      },
      obstacles: [
        { id: 'ice1', type: 'ice', x: 1, y: 1, health: 2, isDestructible: true },
        { id: 'ice2', type: 'ice', x: 8, y: 6, health: 2, isDestructible: true },
        { id: 'chain1', type: 'chain', x: 4, y: 3, health: 1, isDestructible: true },
        { id: 'chain2', type: 'chain', x: 5, y: 4, health: 1, isDestructible: true }
      ],
      powerUps: [
        { type: 'hint', count: 5, maxCount: 5 },
        { type: 'shuffle', count: 2, maxCount: 2 },
        { type: 'bomb', count: 3, maxCount: 3 }
      ]
    },
    // 第6关 - 宝石珠宝 + 水晶风格 (经典模式 + 复杂障碍)
    {
      level: 6,
      boardWidth: 10,
      boardHeight: 10,
      timeLimit: 350,
      theme: GAME_THEMES.gems,
      style: GAME_STYLES.crystal,
      minTileTypes: 8,
      objective: {
        type: 'classic',
        description: '消除所有宝石卡片'
      },
      obstacles: [
        { id: 'rock1', type: 'rock', x: 2, y: 2, health: 1, isDestructible: false },
        { id: 'rock2', type: 'rock', x: 7, y: 7, health: 1, isDestructible: false },
        { id: 'ice1', type: 'ice', x: 4, y: 1, health: 2, isDestructible: true },
        { id: 'ice2', type: 'ice', x: 5, y: 8, health: 2, isDestructible: true },
        { id: 'box1', type: 'box', x: 1, y: 5, health: 1, isDestructible: true },
        { id: 'box2', type: 'box', x: 8, y: 4, health: 1, isDestructible: true }
      ],
      powerUps: [
        { type: 'hint', count: 4, maxCount: 4 },
        { type: 'shuffle', count: 3, maxCount: 3 },
        { type: 'bomb', count: 3, maxCount: 3 }
      ]
    },
    // 第7关 - 美丽花朵 + 自然风格 (收集模式 + 时间压力)
    {
      level: 7,
      boardWidth: 10,
      boardHeight: 10,
      timeLimit: 280,
      theme: GAME_THEMES.flowers,
      style: GAME_STYLES.nature,
      minTileTypes: 8,
      shuffleInterval: 40,
      objective: {
        type: 'collect',
        description: '收集15个玫瑰图案',
        target: { tileType: 0, count: 15 }
      },
      obstacles: [
        { id: 'chain1', type: 'chain', x: 3, y: 3, health: 1, isDestructible: true },
        { id: 'chain2', type: 'chain', x: 6, y: 6, health: 1, isDestructible: true },
        { id: 'chain3', type: 'chain', x: 2, y: 7, health: 1, isDestructible: true },
        { id: 'ice1', type: 'ice', x: 5, y: 2, health: 2, isDestructible: true },
        { id: 'ice2', type: 'ice', x: 7, y: 8, health: 2, isDestructible: true }
      ],
      powerUps: [
        { type: 'hint', count: 5, maxCount: 5 },
        { type: 'shuffle', count: 4, maxCount: 4 },
        { type: 'bomb', count: 4, maxCount: 4 }
      ]
    },
    // 第8关 - 太空探索 + 科幻风格 (解谜模式 + 移动卡片)
    {
      level: 8,
      boardWidth: 12,
      boardHeight: 10,
      timeLimit: 400,
      theme: GAME_THEMES.space,
      style: GAME_STYLES.space,
      minTileTypes: 8,
      movingTiles: true,
      objective: {
        type: 'puzzle',
        description: '在25步内消除所有卡片',
        maxMoves: 25
      },
      obstacles: [
        { id: 'rock1', type: 'rock', x: 3, y: 2, health: 1, isDestructible: false },
        { id: 'rock2', type: 'rock', x: 8, y: 7, health: 1, isDestructible: false },
        { id: 'rock3', type: 'rock', x: 5, y: 5, health: 1, isDestructible: false },
        { id: 'ice1', type: 'ice', x: 1, y: 4, health: 2, isDestructible: true },
        { id: 'ice2', type: 'ice', x: 10, y: 6, health: 2, isDestructible: true },
        { id: 'box1', type: 'box', x: 6, y: 1, health: 1, isDestructible: true },
        { id: 'box2', type: 'box', x: 4, y: 8, health: 1, isDestructible: true }
      ],
      powerUps: [
        { type: 'hint', count: 6, maxCount: 6 },
        { type: 'shuffle', count: 3, maxCount: 3 },
        { type: 'bomb', count: 5, maxCount: 5 }
      ]
    },
    // 第9关 - 混合主题 + 现代风格 (收集模式 + 复杂障碍)
    {
      level: 9,
      boardWidth: 12,
      boardHeight: 10,
      timeLimit: 320,
      theme: GAME_THEMES.electronics, // 重用电子产品主题但增加难度
      style: GAME_STYLES.modern,
      minTileTypes: 8,
      shuffleInterval: 35,
      objective: {
        type: 'collect',
        description: '收集20个手机图案',
        target: { tileType: 0, count: 20 }
      },
      obstacles: [
        { id: 'rock1', type: 'rock', x: 2, y: 3, health: 1, isDestructible: false },
        { id: 'rock2', type: 'rock', x: 9, y: 6, health: 1, isDestructible: false },
        { id: 'ice1', type: 'ice', x: 4, y: 2, health: 2, isDestructible: true },
        { id: 'ice2', type: 'ice', x: 7, y: 7, health: 2, isDestructible: true },
        { id: 'ice3', type: 'ice', x: 1, y: 8, health: 2, isDestructible: true },
        { id: 'chain1', type: 'chain', x: 5, y: 4, health: 1, isDestructible: true },
        { id: 'chain2', type: 'chain', x: 8, y: 1, health: 1, isDestructible: true },
        { id: 'box1', type: 'box', x: 3, y: 6, health: 1, isDestructible: true }
      ],
      powerUps: [
        { type: 'hint', count: 6, maxCount: 6 },
        { type: 'shuffle', count: 4, maxCount: 4 },
        { type: 'bomb', count: 6, maxCount: 6 }
      ]
    },
    // 第10关 - 终极挑战 + 混合风格 (解谜模式 + 所有障碍)
    {
      level: 10,
      boardWidth: 12,
      boardHeight: 12,
      timeLimit: 450,
      theme: GAME_THEMES.gems, // 重用宝石主题作为终极挑战
      style: GAME_STYLES.crystal,
      minTileTypes: 8,
      shuffleInterval: 30,
      movingTiles: true,
      objective: {
        type: 'puzzle',
        description: '在20步内消除所有卡片',
        maxMoves: 20
      },
      obstacles: [
        { id: 'rock1', type: 'rock', x: 3, y: 3, health: 1, isDestructible: false },
        { id: 'rock2', type: 'rock', x: 8, y: 8, health: 1, isDestructible: false },
        { id: 'rock3', type: 'rock', x: 5, y: 1, health: 1, isDestructible: false },
        { id: 'rock4', type: 'rock', x: 1, y: 10, health: 1, isDestructible: false },
        { id: 'ice1', type: 'ice', x: 2, y: 5, health: 2, isDestructible: true },
        { id: 'ice2', type: 'ice', x: 9, y: 4, health: 2, isDestructible: true },
        { id: 'ice3', type: 'ice', x: 6, y: 9, health: 2, isDestructible: true },
        { id: 'ice4', type: 'ice', x: 4, y: 2, health: 2, isDestructible: true },
        { id: 'chain1', type: 'chain', x: 7, y: 6, health: 1, isDestructible: true },
        { id: 'chain2', type: 'chain', x: 2, y: 8, health: 1, isDestructible: true },
        { id: 'box1', type: 'box', x: 5, y: 5, health: 1, isDestructible: true },
        { id: 'box2', type: 'box', x: 10, y: 2, health: 1, isDestructible: true }
      ],
      powerUps: [
        { type: 'hint', count: 8, maxCount: 8 },
        { type: 'shuffle', count: 5, maxCount: 5 },
        { type: 'bomb', count: 8, maxCount: 8 }
      ]
    }
  ];
  
  return levels;
}

// 获取关卡配置
export function getLevelConfig(level: number): LevelConfig {
  const configs = generateLevelConfigs();
  return configs[level - 1] || configs[configs.length - 1];
}

// 游戏配置
export const GAME_CONFIG = {
  POINTS_PER_MATCH: 100,
  TIME_BONUS: 10,
  MAX_LEVELS: 10,
};

// 生成游戏棋盘（包含障碍物处理）
export function generateGameBoard(levelConfig: LevelConfig): GameTile[] {
  const tiles: GameTile[] = [];
  const totalCells = levelConfig.boardWidth * levelConfig.boardHeight;
  const obstacles = levelConfig.obstacles || [];
  
  // 计算可用于放置卡片的位置
  const availableCells = totalCells - obstacles.length;
  
  // 确保可用位置数为偶数
  const actualTiles = availableCells % 2 === 0 ? availableCells : availableCells - 1;
  const pairsNeeded = actualTiles / 2;
  
  const availableImages = levelConfig.theme.images;
  const minTypes = Math.max(levelConfig.minTileTypes, Math.min(pairsNeeded, availableImages.length));
  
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
  
  // 打乱数组
  shuffleArray(tilesData);
  
  // 创建障碍物位置集合
  const obstaclePositions = new Set(obstacles.map(obs => `${obs.x}-${obs.y}`));
  
  // 创建游戏方块，跳过障碍物位置
  let dataIndex = 0;
  for (let y = 0; y < levelConfig.boardHeight; y++) {
    for (let x = 0; x < levelConfig.boardWidth; x++) {
      const posKey = `${x}-${y}`;
      
      // 如果这个位置有障碍物，跳过
      if (obstaclePositions.has(posKey)) {
        continue;
      }
      
      // 如果还有卡片数据，创建卡片
      if (dataIndex < tilesData.length) {
        const tileData = tilesData[dataIndex];
        tiles.push({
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

// 检查两个方块是否可以连接（考虑障碍物）
export function canConnect(tile1: GameTile, tile2: GameTile, tiles: GameTile[], levelConfig: LevelConfig, obstacles: Obstacle[] = []): boolean | PathPoint[] {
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
  
  // 标记障碍物为阻挡
  obstacles.forEach(obstacle => {
    if (obstacle.x >= 0 && obstacle.x < levelConfig.boardWidth && 
        obstacle.y >= 0 && obstacle.y < levelConfig.boardHeight) {
      board[obstacle.y][obstacle.x] = true;
    }
  });
  
  const start = { x: tile1.x, y: tile1.y };
  const end = { x: tile2.x, y: tile2.y };
  
  // 1. 检查直接连接
  const directPath = findDirectPath(start, end, board, levelConfig);
  if (directPath) {
    return directPath;
  }
  
  // 2. 检查一个转弯的连接
  const oneCornerPath = findOneCornerPath(start, end, board, levelConfig);
  if (oneCornerPath) {
    return oneCornerPath;
  }
  
  // 3. 检查两个转弯的连接
  const twoCornerPath = findTwoCornerPath(start, end, board, levelConfig);
  if (twoCornerPath) {
    return twoCornerPath;
  }
  
  return false;
}

// 使用道具：爆破
export function useBombPowerUp(position: Position, tiles: GameTile[], levelConfig: LevelConfig): GameTile[] {
  const newTiles = tiles.map(t => ({ ...t }));
  
  // 爆破范围：3x3区域
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      const targetX = position.x + dx;
      const targetY = position.y + dy;
      
      const tileIndex = newTiles.findIndex(t => t.x === targetX && t.y === targetY && !t.isMatched);
      if (tileIndex !== -1) {
        newTiles[tileIndex].isMatched = true;
        newTiles[tileIndex].isAnimating = true;
        newTiles[tileIndex].animationType = 'explode';
      }
    }
  }
  
  return newTiles;
}

// 处理障碍物伤害
export function damageObstacle(obstacle: Obstacle): Obstacle {
  return {
    ...obstacle,
    health: Math.max(0, obstacle.health - 1)
  };
}

// 检查障碍物是否被摧毁
export function isObstacleDestroyed(obstacle: Obstacle): boolean {
  return obstacle.health <= 0;
}

// 处理链条障碍物的连锁反应
export function handleChainReaction(destroyedObstacle: Obstacle, obstacles: Obstacle[]): Obstacle[] {
  if (destroyedObstacle.type !== 'chain') {
    return obstacles;
  }
  
  const newObstacles = obstacles.map(obs => ({ ...obs }));
  
  // 找到相邻的链条障碍物
  const adjacentChains = newObstacles.filter(obs => 
    obs.type === 'chain' && 
    obs.id !== destroyedObstacle.id &&
    Math.abs(obs.x - destroyedObstacle.x) <= 1 && 
    Math.abs(obs.y - destroyedObstacle.y) <= 1
  );
  
  // 递归摧毁相邻的链条
  adjacentChains.forEach(chain => {
    const chainIndex = newObstacles.findIndex(obs => obs.id === chain.id);
    if (chainIndex !== -1) {
      newObstacles[chainIndex].health = 0;
    }
  });
  
  return newObstacles;
}

// 检查目标完成情况
export function checkObjectiveProgress(tiles: GameTile[], objective: LevelObjective): number {
  switch (objective.type) {
    case 'classic':
      const matchedTiles = tiles.filter(tile => tile.isMatched).length;
      return matchedTiles / tiles.length;
    
    case 'collect':
      if (objective.target) {
        const collectedCount = tiles.filter(tile => 
          tile.isMatched && tile.type === objective.target!.tileType
        ).length;
        return Math.min(collectedCount / (objective.target.count || 1), 1);
      }
      return 0;
    
    case 'puzzle':
      return tiles.every(tile => tile.isMatched) ? 1 : 0;
    
    default:
      return 0;
  }
}

// 检查是否还有可消除的方块（考虑障碍物）
export function hasAvailableMoves(tiles: GameTile[], levelConfig: LevelConfig, obstacles: Obstacle[] = []): boolean {
  return getHint(tiles, levelConfig, obstacles) !== null;
}

// 获取提示（考虑障碍物）
export function getHint(tiles: GameTile[], levelConfig: LevelConfig, obstacles: Obstacle[] = []): [GameTile, GameTile] | null {
  const availableTiles = tiles.filter(tile => !tile.isMatched);
  
  for (let i = 0; i < availableTiles.length; i++) {
    for (let j = i + 1; j < availableTiles.length; j++) {
      const tile1 = availableTiles[i];
      const tile2 = availableTiles[j];
      
      if (canConnect(tile1, tile2, tiles, levelConfig, obstacles)) {
        return [tile1, tile2];
      }
    }
  }
  
  return null;
}

// 打乱数组
function shuffleArray<T>(array: T[]): void {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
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

// 检查游戏是否结束
export function isGameComplete(tiles: GameTile[]): boolean {
  return tiles.every(tile => tile.isMatched);
}

// 打乱棋盘（确保洗牌后有可消除的方块）
export function shuffleBoard(tiles: GameTile[], levelConfig: LevelConfig): GameTile[] {
  const availableTiles = tiles.filter(tile => !tile.isMatched);
  
  if (availableTiles.length === 0) {
    return tiles;
  }
  
  // 提取可用方块的数据
  const tilesData = availableTiles.map(tile => ({
    type: tile.type,
    image: tile.image
  }));
  
  let newTiles: GameTile[] = [];
  let attempts = 0;
  const maxAttempts = 50; // 最大尝试次数
  
  do {
    // 打乱数据
    shuffleArray(tilesData);
    
    // 重新分配到位置
    newTiles = [];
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
    
    attempts++;
    
    // 检查是否有可消除的方块，如果有就跳出循环
    if (hasAvailableMoves(newTiles, levelConfig) || attempts >= maxAttempts) {
      break;
    }
  } while (attempts < maxAttempts);
  
  // 如果经过多次尝试仍然没有可消除的方块，使用特殊策略
  if (!hasAvailableMoves(newTiles, levelConfig) && attempts >= maxAttempts) {
    console.warn('洗牌后仍无可消除方块，使用特殊策略');
    newTiles = createGuaranteedSolvableBoard(tiles, levelConfig);
  }
  
  return newTiles;
}

// 创建一个保证有解的棋盘布局
function createGuaranteedSolvableBoard(tiles: GameTile[], levelConfig: LevelConfig): GameTile[] {
  const availableTiles = tiles.filter(tile => !tile.isMatched);
  
  if (availableTiles.length === 0) {
    return tiles;
  }
  
  // 按类型分组
  const tilesByType: Record<number, GameTile[]> = {};
  availableTiles.forEach(tile => {
    if (!tilesByType[tile.type]) {
      tilesByType[tile.type] = [];
    }
    tilesByType[tile.type].push(tile);
  });
  
  const newTiles: GameTile[] = [];
  const positions: Position[] = [];
  
  // 收集所有可用位置
  for (let y = 0; y < levelConfig.boardHeight; y++) {
    for (let x = 0; x < levelConfig.boardWidth; x++) {
      const existingTile = tiles.find(t => t.x === x && t.y === y);
      if (existingTile?.isMatched) {
        newTiles.push(existingTile);
      } else {
        positions.push({ x, y });
      }
    }
  }
  
  // 为每种类型的方块分配位置，确保至少有一对可以直接连接
  let positionIndex = 0;
  
  Object.entries(tilesByType).forEach(([typeStr, tilesOfType]) => {
    const type = parseInt(typeStr);
    const image = tilesOfType[0].image;
    
    for (let i = 0; i < tilesOfType.length && positionIndex < positions.length; i++) {
      const pos = positions[positionIndex];
      newTiles.push({
        id: `${pos.x}-${pos.y}`,
        type,
        image,
        x: pos.x,
        y: pos.y,
        isSelected: false,
        isMatched: false,
      });
      positionIndex++;
    }
  });
  
  return newTiles;
}