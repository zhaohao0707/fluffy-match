import { useState, useEffect, useCallback } from 'react';
import { GameState, GameTile, PathPoint, LevelConfig } from '@/types/game';
import { 
  generateGameBoard, 
  canConnect, 
  getHint, 
  isGameComplete, 
  hasAvailableMoves,
  shuffleBoard,
  getLevelConfig,
  GAME_CONFIG 
} from '@/utils/gameLogic';
import GameBoard from '@/components/game/GameBoard';
import GameControls from '@/components/game/GameControls';
import { useToast } from '@/hooks/use-toast';

export default function PetLinkGame() {
  const { toast } = useToast();
  
  const [currentLevel, setCurrentLevel] = useState(1);
  const [levelConfig, setLevelConfig] = useState<LevelConfig>(getLevelConfig(1));
  
  const [gameState, setGameState] = useState<GameState>({
    tiles: [],
    score: 0,
    timeLeft: levelConfig.timeLimit,
    isPlaying: false,
    isPaused: false,
    selectedTiles: [],
    level: 1,
    gameOver: false,
    gameWon: false,
    shuffleTimeLeft: levelConfig.shuffleInterval,
    isShuffling: false,
  });

  const [hintTiles, setHintTiles] = useState<[GameTile, GameTile] | null>(null);
  const [connectionPath, setConnectionPath] = useState<PathPoint[] | null>(null);
  const [connectionTiles, setConnectionTiles] = useState<[GameTile, GameTile] | null>(null);

  // 初始化游戏
  const initializeGame = useCallback((level: number = currentLevel) => {
    const config = getLevelConfig(level);
    const tiles = generateGameBoard(config);
    
    setLevelConfig(config);
    setGameState(prev => ({
      ...prev,
      tiles,
      score: level === 1 ? 0 : prev.score, // 保持总分数
      timeLeft: config.timeLimit,
      isPlaying: false,
      isPaused: false,
      selectedTiles: [],
      level,
      gameOver: false,
      gameWon: false,
      shuffleTimeLeft: config.shuffleInterval,
      isShuffling: false,
    }));
    setHintTiles(null);
    setConnectionPath(null);
    setConnectionTiles(null);
  }, [currentLevel]);

  // 开始游戏
  const startGame = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      isPlaying: true,
      isPaused: false,
    }));
  }, []);

  // 暂停/继续游戏
  const togglePause = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      isPaused: !prev.isPaused,
    }));
  }, []);

  // 重新开始游戏
  const restartGame = useCallback(() => {
    initializeGame(currentLevel);
    toast({
      title: "游戏重新开始",
      description: `关卡 ${currentLevel} 重新开始！`,
    });
  }, [initializeGame, currentLevel, toast]);

  // 下一关
  const nextLevel = useCallback(() => {
    const newLevel = currentLevel + 1;
    if (newLevel <= 5) {
      setCurrentLevel(newLevel);
      initializeGame(newLevel);
      toast({
        title: "进入下一关",
        description: `欢迎来到关卡 ${newLevel}！`,
      });
    }
  }, [currentLevel, initializeGame, toast]);

  // 显示提示
  const showHint = useCallback(() => {
    const hint = getHint(gameState.tiles, levelConfig);
    if (hint) {
      setHintTiles(hint);
      toast({
        title: "提示",
        description: "高亮显示的方块可以消除！",
      });
      // 3秒后清除提示
      setTimeout(() => setHintTiles(null), 3000);
    } else {
      toast({
        title: "没有可消除的方块",
        description: "当前没有可以连接的方块对！",
        variant: "destructive",
      });
    }
  }, [gameState.tiles, levelConfig, toast]);

  // 手动打乱
  const handleShuffle = useCallback(() => {
    if (levelConfig.shuffleInterval) {
      setGameState(prev => {
        const newTiles = shuffleBoard(prev.tiles, levelConfig);
        return {
          ...prev,
          tiles: newTiles,
          isShuffling: true,
          shuffleTimeLeft: levelConfig.shuffleInterval,
        };
      });
      
      toast({
        title: "棋盘已打乱",
        description: "方块位置已重新排列！",
      });

      // 清除打乱状态
      setTimeout(() => {
        setGameState(prev => ({ ...prev, isShuffling: false }));
      }, 500);
    }
  }, [levelConfig, toast]);

  // 处理方块点击
  const handleTileClick = useCallback((tile: GameTile) => {
    if (!gameState.isPlaying || gameState.isPaused || tile.isMatched || tile.isAnimating) {
      return;
    }

    setHintTiles(null); // 清除提示
    setConnectionPath(null); // 清除连接线
    setConnectionTiles(null); // 清除连接方块

    setGameState(prev => {
      const newSelectedTiles = [...prev.selectedTiles];
      const newTiles = prev.tiles.map(t => ({ ...t }));

      // 如果点击的是已选中的方块，取消选中
      if (tile.isSelected) {
        const index = newSelectedTiles.findIndex(t => t.id === tile.id);
        if (index !== -1) {
          newSelectedTiles.splice(index, 1);
          const tileIndex = newTiles.findIndex(t => t.id === tile.id);
          if (tileIndex !== -1) {
            newTiles[tileIndex].isSelected = false;
          }
        }
        return {
          ...prev,
          tiles: newTiles,
          selectedTiles: newSelectedTiles,
        };
      }

      // 如果已经选中了两个方块，清除之前的选择
      if (newSelectedTiles.length >= 2) {
        newSelectedTiles.forEach(selectedTile => {
          const tileIndex = newTiles.findIndex(t => t.id === selectedTile.id);
          if (tileIndex !== -1) {
            newTiles[tileIndex].isSelected = false;
          }
        });
        newSelectedTiles.length = 0;
      }

      // 选中当前方块
      newSelectedTiles.push(tile);
      const tileIndex = newTiles.findIndex(t => t.id === tile.id);
      if (tileIndex !== -1) {
        newTiles[tileIndex].isSelected = true;
      }

      // 如果选中了两个方块，检查是否可以连接
      if (newSelectedTiles.length === 2) {
        const [tile1, tile2] = newSelectedTiles;
        const connectionResult = canConnect(tile1, tile2, newTiles, levelConfig);
        
        if (connectionResult && Array.isArray(connectionResult)) {
          // 可以连接，显示连接线
          setConnectionPath(connectionResult);
          setConnectionTiles([tile1, tile2]);
          
          // 设置消除动画
          const animationType = levelConfig.style.effectStyle as 'explode' | 'shatter' | 'smoke' | 'fade';
          const tile1Index = newTiles.findIndex(t => t.id === tile1.id);
          const tile2Index = newTiles.findIndex(t => t.id === tile2.id);
          
          if (tile1Index !== -1 && tile2Index !== -1) {
            newTiles[tile1Index].isAnimating = true;
            newTiles[tile1Index].animationType = animationType;
            newTiles[tile2Index].isAnimating = true;
            newTiles[tile2Index].animationType = animationType;
          }
          
          // 延迟消除方块，让玩家看到连接线和动画
          setTimeout(() => {
            setGameState(currentState => {
              const updatedTiles = currentState.tiles.map(t => ({ ...t }));
              const tile1Index = updatedTiles.findIndex(t => t.id === tile1.id);
              const tile2Index = updatedTiles.findIndex(t => t.id === tile2.id);
              
              if (tile1Index !== -1 && tile2Index !== -1) {
                updatedTiles[tile1Index].isMatched = true;
                updatedTiles[tile1Index].isSelected = false;
                updatedTiles[tile1Index].isAnimating = false;
                updatedTiles[tile2Index].isMatched = true;
                updatedTiles[tile2Index].isSelected = false;
                updatedTiles[tile2Index].isAnimating = false;
              }

              const newScore = currentState.score + GAME_CONFIG.POINTS_PER_MATCH;
              
              toast({
                title: "消除成功！",
                description: `+${GAME_CONFIG.POINTS_PER_MATCH} 分`,
              });

              // 清除连接线
              setConnectionPath(null);
              setConnectionTiles(null);

              // 检查游戏是否完成
              const gameComplete = isGameComplete(updatedTiles);
              if (gameComplete) {
                return {
                  ...currentState,
                  tiles: updatedTiles,
                  selectedTiles: [],
                  score: newScore,
                  gameWon: true,
                  isPlaying: false,
                };
              }

              // 检查是否还有可消除的方块
              if (!hasAvailableMoves(updatedTiles, levelConfig)) {
                return {
                  ...currentState,
                  tiles: updatedTiles,
                  selectedTiles: [],
                  score: newScore,
                  gameOver: true,
                  isPlaying: false,
                };
              }

              return {
                ...currentState,
                tiles: updatedTiles,
                selectedTiles: [],
                score: newScore,
              };
            });
          }, 1000); // 显示连接线和动画1秒

          // 立即返回当前状态，保持选中状态直到连接线消失
          return {
            ...prev,
            tiles: newTiles,
            selectedTiles: newSelectedTiles,
          };
        } else {
          // 不能连接，立即清除所有选择状态
          const clearedTiles = newTiles.map(t => ({
            ...t,
            isSelected: false
          }));
          
          toast({
            title: "无法连接",
            description: "这两个方块无法连接！",
            variant: "destructive",
          });

          return {
            ...prev,
            tiles: clearedTiles,
            selectedTiles: [],
          };
        }
      }

      return {
        ...prev,
        tiles: newTiles,
        selectedTiles: newSelectedTiles,
      };
    });
  }, [gameState.isPlaying, gameState.isPaused, levelConfig, toast]);

  // 游戏计时器
  useEffect(() => {
    if (!gameState.isPlaying || gameState.isPaused || gameState.gameOver || gameState.gameWon) {
      return;
    }

    const timer = setInterval(() => {
      setGameState(prev => {
        if (prev.timeLeft <= 1) {
          toast({
            title: "时间到！",
            description: "游戏结束，再试一次吧！",
            variant: "destructive",
          });
          return {
            ...prev,
            timeLeft: 0,
            gameOver: true,
            isPlaying: false,
          };
        }
        return {
          ...prev,
          timeLeft: prev.timeLeft - 1,
        };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState.isPlaying, gameState.isPaused, gameState.gameOver, gameState.gameWon, toast]);

  // 自动打乱计时器
  useEffect(() => {
    if (!gameState.isPlaying || gameState.isPaused || gameState.gameOver || gameState.gameWon || !levelConfig.shuffleInterval) {
      return;
    }

    const timer = setInterval(() => {
      setGameState(prev => {
        if (prev.shuffleTimeLeft && prev.shuffleTimeLeft <= 1) {
          const newTiles = shuffleBoard(prev.tiles, levelConfig);
          toast({
            title: "自动打乱",
            description: "棋盘已自动重新排列！",
          });
          return {
            ...prev,
            tiles: newTiles,
            shuffleTimeLeft: levelConfig.shuffleInterval,
            isShuffling: true,
          };
        }
        return {
          ...prev,
          shuffleTimeLeft: prev.shuffleTimeLeft ? prev.shuffleTimeLeft - 1 : undefined,
        };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState.isPlaying, gameState.isPaused, gameState.gameOver, gameState.gameWon, levelConfig, toast]);

  // 清除打乱状态
  useEffect(() => {
    if (gameState.isShuffling) {
      const timer = setTimeout(() => {
        setGameState(prev => ({ ...prev, isShuffling: false }));
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [gameState.isShuffling]);

  // 初始化游戏
  useEffect(() => {
    initializeGame(1);
  }, []);

  return (
    <div 
      className="min-h-screen p-4"
      style={{
        backgroundImage: `url(${levelConfig.theme.background})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* 背景遮罩 */}
      <div className="absolute inset-0 bg-black bg-opacity-30" />
      
      <div className="relative max-w-7xl mx-auto">
        {/* 游戏标题 */}
        <div className="text-center mb-8">
          <div className="relative inline-block">
            {/* 背景光晕效果 */}
            <div className="absolute -inset-4 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 rounded-full blur-2xl opacity-30 animate-pulse"></div>
            
            {/* 主标题 */}
            <h1 className="relative text-5xl md:text-7xl font-black mb-4">
              {/* 底层阴影 */}
              <span className="absolute inset-0 bg-gradient-to-r from-gray-800 to-gray-900 bg-clip-text text-transparent transform translate-x-2 translate-y-2 blur-sm">
                萌宠连连看
              </span>
              
              {/* 中层渐变 */}
              <span className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent transform translate-x-1 translate-y-1">
                萌宠连连看
              </span>
              
              {/* 顶层高光 */}
              <span className="relative bg-gradient-to-r from-pink-300 via-purple-300 to-blue-300 bg-clip-text text-transparent">
                萌宠连连看
              </span>
              
              {/* 闪光效果 */}
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent bg-clip-text text-transparent opacity-40 animate-pulse">
                萌宠连连看
              </span>
            </h1>
            
            {/* 装饰性元素 */}
            <div className="absolute -top-6 -left-6 w-12 h-12 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full opacity-60 animate-bounce" style={{ animationDelay: '0s' }}></div>
            <div className="absolute -top-4 -right-8 w-8 h-8 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full opacity-60 animate-bounce" style={{ animationDelay: '0.5s' }}></div>
            <div className="absolute -bottom-6 -left-4 w-6 h-6 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full opacity-60 animate-bounce" style={{ animationDelay: '1s' }}></div>
            <div className="absolute -bottom-4 -right-6 w-10 h-10 bg-gradient-to-r from-cyan-400 to-pink-400 rounded-full opacity-60 animate-bounce" style={{ animationDelay: '1.5s' }}></div>
          </div>
          
          {/* 副标题 */}
          <p className="text-white text-xl md:text-2xl font-semibold drop-shadow-2xl opacity-90 tracking-wide">
            🎮 休闲益智 · 萌趣无限 🎮
          </p>
        </div>

        {/* 游戏控制面板 */}
        <div className="mb-6">
          <GameControls
            gameState={gameState}
            levelConfig={levelConfig}
            onStart={startGame}
            onPause={togglePause}
            onRestart={restartGame}
            onHint={showHint}
            onShuffle={handleShuffle}
            onNextLevel={nextLevel}
          />
        </div>

        {/* 游戏棋盘 */}
        <div className="flex justify-center">
          <GameBoard
            tiles={gameState.tiles}
            onTileClick={handleTileClick}
            hintTiles={hintTiles}
            connectionPath={connectionPath}
            connectionTiles={connectionTiles}
            levelConfig={levelConfig}
          />
        </div>

        {/* 游戏说明 */}
        <div className="mt-8 max-w-2xl mx-auto">
          <div className="bg-white bg-opacity-90 rounded-lg shadow-md p-6 backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">游戏规则</h3>
            <ul className="text-gray-600 space-y-2 text-sm">
              <li>• 点击两个相同的图案进行配对消除</li>
              <li>• 连接路径不能超过两个转弯</li>
              <li>• 连接路径上不能有其他方块阻挡</li>
              <li>• 在时间限制内消除所有方块即可获胜</li>
              <li>• 使用提示功能可以找到可消除的方块对</li>
              <li>• 成功连接时会显示蓝色连接线动画</li>
              {levelConfig.shuffleInterval && (
                <li>• 每 {levelConfig.shuffleInterval} 秒会自动打乱棋盘</li>
              )}
              {levelConfig.movingTiles && (
                <li>• 部分方块会缓慢移动，增加挑战难度</li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}