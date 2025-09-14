import { useState, useEffect, useCallback } from 'react';
import { GameState, GameTile, LevelConfig, Obstacle, PowerUp } from '@/types/game';
import { 
  generateGameBoard, 
  canConnect, 
  getHint, 
  isGameComplete, 
  hasAvailableMoves,
  shuffleBoard,
  getLevelConfig,
  useBombPowerUp,
  damageObstacle,
  isObstacleDestroyed,
  handleChainReaction,
  checkObjectiveProgress,
  GAME_CONFIG 
} from '@/utils/gameLogic';
import GameBoard from '@/components/game/GameBoard';
import GameControls from '@/components/game/GameControls';
import PowerUpPanel from '@/components/game/PowerUpPanel';
import { useToast } from '@/hooks/use-toast';

export default function PetLinkGame() {
  const { toast } = useToast();
  
  const [currentLevel, setCurrentLevel] = useState(1);
  const [levelConfig, setLevelConfig] = useState<LevelConfig>(getLevelConfig(1));
  const [bombMode, setBombMode] = useState(false);
  
  const [gameState, setGameState] = useState<GameState>({
    tiles: [],
    obstacles: [],
    powerUps: [],
    score: 0,
    timeLeft: levelConfig.timeLimit,
    movesLeft: levelConfig.objective.maxMoves,
    isPlaying: false,
    isPaused: false,
    selectedTiles: [],
    level: 1,
    gameOver: false,
    gameWon: false,
    shuffleTimeLeft: levelConfig.shuffleInterval,
    isShuffling: false,
    objective: levelConfig.objective,
    objectiveProgress: 0,
  });

  const [hintTiles, setHintTiles] = useState<[GameTile, GameTile] | null>(null);

  // 初始化游戏
  const initializeGame = useCallback((level: number = currentLevel) => {
    const config = getLevelConfig(level);
    const tiles = generateGameBoard(config);
    const obstacles = config.obstacles ? [...config.obstacles] : [];
    const powerUps = config.powerUps ? [...config.powerUps] : [];
    
    setLevelConfig(config);
    setGameState(prev => ({
      ...prev,
      tiles,
      obstacles,
      powerUps,
      score: level === 1 ? 0 : prev.score, // 保持总分数
      timeLeft: config.timeLimit,
      movesLeft: config.objective.maxMoves,
      isPlaying: false,
      isPaused: false,
      selectedTiles: [],
      level,
      gameOver: false,
      gameWon: false,
      shuffleTimeLeft: config.shuffleInterval,
      isShuffling: false,
      objective: config.objective,
      objectiveProgress: 0,
    }));
    setHintTiles(null);
    setBombMode(false);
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

  // 下一关（自动进入）
  const nextLevel = useCallback(() => {
    const newLevel = currentLevel + 1;
    if (newLevel <= GAME_CONFIG.MAX_LEVELS) {
      setCurrentLevel(newLevel);
      initializeGame(newLevel);
      
      // 自动开始下一关
      setTimeout(() => {
        setGameState(prev => ({
          ...prev,
          isPlaying: true,
          isPaused: false,
        }));
      }, 1000);
      
      toast({
        title: "进入下一关",
        description: `关卡 ${newLevel} 自动开始！`,
      });
    }
  }, [currentLevel, initializeGame, toast]);

  // 使用道具
  const usePowerUp = useCallback((type: PowerUp['type']) => {
    const powerUp = gameState.powerUps.find(p => p.type === type);
    if (!powerUp || powerUp.count <= 0) return;

    switch (type) {
      case 'hint':
        const hint = getHint(gameState.tiles, levelConfig, gameState.obstacles);
        if (hint) {
          setHintTiles(hint);
          setGameState(prev => ({
            ...prev,
            powerUps: prev.powerUps.map(p => 
              p.type === 'hint' ? { ...p, count: p.count - 1 } : p
            )
          }));
          toast({
            title: "提示",
            description: "高亮显示的方块可以消除！",
          });
          setTimeout(() => setHintTiles(null), 3000);
        } else {
          toast({
            title: "没有可消除的方块",
            description: "当前没有可以连接的方块对！",
            variant: "destructive",
          });
        }
        break;

      case 'shuffle':
        setGameState(prev => {
          const newTiles = shuffleBoard(prev.tiles, levelConfig);
          return {
            ...prev,
            tiles: newTiles,
            powerUps: prev.powerUps.map(p => 
              p.type === 'shuffle' ? { ...p, count: p.count - 1 } : p
            ),
            isShuffling: true,
          };
        });
        toast({
          title: "洗牌",
          description: "棋盘已重新排列！",
        });
        setTimeout(() => {
          setGameState(prev => ({ ...prev, isShuffling: false }));
        }, 500);
        break;

      case 'bomb':
        setBombMode(true);
        setGameState(prev => ({
          ...prev,
          powerUps: prev.powerUps.map(p => 
            p.type === 'bomb' ? { ...p, count: p.count - 1 } : p
          )
        }));
        toast({
          title: "爆破模式",
          description: "点击任意位置进行爆破！",
        });
        break;
    }
  }, [gameState.tiles, gameState.powerUps, gameState.obstacles, levelConfig, toast]);

  // 处理方块点击
  const handleTileClick = useCallback((tile: GameTile) => {
    if (!gameState.isPlaying || gameState.isPaused || tile.isMatched || tile.isAnimating) {
      return;
    }

    // 爆破模式
    if (bombMode) {
      const newTiles = useBombPowerUp({ x: tile.x, y: tile.y }, gameState.tiles, levelConfig);
      setGameState(prev => ({ ...prev, tiles: newTiles }));
      setBombMode(false);
      toast({
        title: "爆破成功！",
        description: "周围的卡片已被消除！",
      });
      return;
    }

    setHintTiles(null);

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
        const connectionResult = canConnect(tile1, tile2, newTiles, levelConfig, prev.obstacles);
        
        if (connectionResult) {
          // 可以连接，设置消除动画
          const animationType = levelConfig.style.effectStyle as 'explode' | 'shatter' | 'smoke' | 'fade';
          const tile1Index = newTiles.findIndex(t => t.id === tile1.id);
          const tile2Index = newTiles.findIndex(t => t.id === tile2.id);
          
          if (tile1Index !== -1 && tile2Index !== -1) {
            newTiles[tile1Index].isAnimating = true;
            newTiles[tile1Index].animationType = animationType;
            newTiles[tile2Index].isAnimating = true;
            newTiles[tile2Index].animationType = animationType;
          }

          // 延迟消除，让玩家看到动画
          setTimeout(() => {
            setGameState(currentState => {
              const updatedTiles = currentState.tiles.map(t => ({ ...t }));
              const updatedObstacles = [...currentState.obstacles];
              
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

              // 处理相邻障碍物
              const adjacentObstacles = updatedObstacles.filter(obs => {
                const dist1 = Math.abs(obs.x - tile1.x) + Math.abs(obs.y - tile1.y);
                const dist2 = Math.abs(obs.x - tile2.x) + Math.abs(obs.y - tile2.y);
                return (dist1 === 1 || dist2 === 1) && obs.isDestructible;
              });

              adjacentObstacles.forEach(obs => {
                const obsIndex = updatedObstacles.findIndex(o => o.id === obs.id);
                if (obsIndex !== -1) {
                  updatedObstacles[obsIndex] = damageObstacle(obs);
                  if (isObstacleDestroyed(updatedObstacles[obsIndex])) {
                    // 处理链条反应
                    const chainReaction = handleChainReaction(updatedObstacles[obsIndex], updatedObstacles);
                    updatedObstacles.splice(0, updatedObstacles.length, ...chainReaction.filter(o => !isObstacleDestroyed(o)));
                  }
                }
              });

              const newScore = currentState.score + GAME_CONFIG.POINTS_PER_MATCH;
              const newMovesLeft = currentState.movesLeft ? currentState.movesLeft - 1 : undefined;
              const progress = checkObjectiveProgress(updatedTiles, currentState.objective);
              
              toast({
                title: "消除成功！",
                description: `+${GAME_CONFIG.POINTS_PER_MATCH} 分`,
              });

              // 检查游戏是否完成
              const gameComplete = progress >= 1;
              if (gameComplete) {
                return {
                  ...currentState,
                  tiles: updatedTiles,
                  obstacles: updatedObstacles,
                  selectedTiles: [],
                  score: newScore,
                  movesLeft: newMovesLeft,
                  gameWon: true,
                  isPlaying: false,
                  objectiveProgress: progress,
                };
              }

              // 检查是否失败（移除无可消除方块的检查，因为会自动洗牌）
              const movesExhausted = newMovesLeft !== undefined && newMovesLeft <= 0;
              
              if (movesExhausted) {
                return {
                  ...currentState,
                  tiles: updatedTiles,
                  obstacles: updatedObstacles,
                  selectedTiles: [],
                  score: newScore,
                  movesLeft: newMovesLeft,
                  gameOver: true,
                  isPlaying: false,
                  objectiveProgress: progress,
                };
              }

              return {
                ...currentState,
                tiles: updatedTiles,
                obstacles: updatedObstacles,
                selectedTiles: [],
                score: newScore,
                movesLeft: newMovesLeft,
                objectiveProgress: progress,
              };
            });
          }, 800);

          return {
            ...prev,
            tiles: newTiles,
            selectedTiles: newSelectedTiles,
          };
        } else {
          // 不能连接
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
  }, [gameState.isPlaying, gameState.isPaused, levelConfig, bombMode, gameState.tiles, gameState.obstacles, toast]);

  // 处理障碍物点击
  const handleObstacleClick = useCallback((obstacle: Obstacle) => {
    if (bombMode && obstacle.isDestructible) {
      setGameState(prev => {
        const updatedObstacles = prev.obstacles.map(obs => 
          obs.id === obstacle.id ? damageObstacle(obs) : obs
        );
        
        const finalObstacles = updatedObstacles.filter(obs => !isObstacleDestroyed(obs));
        
        return {
          ...prev,
          obstacles: finalObstacles
        };
      });
      
      setBombMode(false);
      toast({
        title: "障碍物被摧毁！",
        description: "障碍物已被爆破清除！",
      });
    }
  }, [bombMode, toast]);

  // 检查是否需要自动洗牌
  const checkAndAutoShuffle = useCallback(() => {
    if (!gameState.isPlaying || gameState.isPaused || gameState.gameOver || gameState.gameWon) {
      return;
    }

    const availableTiles = gameState.tiles.filter(tile => !tile.isMatched);
    if (availableTiles.length > 0 && !hasAvailableMoves(gameState.tiles, levelConfig, gameState.obstacles)) {
      // 没有可消除的方块，自动洗牌
      setGameState(prev => {
        const newTiles = shuffleBoard(prev.tiles, levelConfig);
        return {
          ...prev,
          tiles: newTiles,
          isShuffling: true,
        };
      });
      
      toast({
        title: "自动洗牌",
        description: "没有可消除的方块，棋盘已自动重新排列！",
      });

      setTimeout(() => {
        setGameState(prev => ({ ...prev, isShuffling: false }));
      }, 500);
    }
  }, [gameState.isPlaying, gameState.isPaused, gameState.gameOver, gameState.gameWon, gameState.tiles, gameState.obstacles, levelConfig, toast]);

  // 在游戏状态改变后检查是否需要自动洗牌
  useEffect(() => {
    const timer = setTimeout(() => {
      checkAndAutoShuffle();
    }, 1000); // 延迟1秒检查，确保动画完成
    
    return () => clearTimeout(timer);
  }, [gameState.tiles, checkAndAutoShuffle]);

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
      className="min-h-screen p-2 md:p-4"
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
        <div className="text-center mb-4 md:mb-8">
          <div className="relative inline-block">
            {/* 背景光晕效果 */}
            <div className="absolute -inset-4 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 rounded-full blur-2xl opacity-30 animate-pulse"></div>
            
            {/* 主标题 */}
            <h1 className="relative text-3xl md:text-5xl lg:text-7xl font-black mb-2 md:mb-4">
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
            <div className="absolute -top-6 -left-6 w-8 h-8 md:w-12 md:h-12 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full opacity-60 animate-bounce" style={{ animationDelay: '0s' }}></div>
            <div className="absolute -top-4 -right-8 w-6 h-6 md:w-8 md:h-8 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full opacity-60 animate-bounce" style={{ animationDelay: '0.5s' }}></div>
            <div className="absolute -bottom-6 -left-4 w-4 h-4 md:w-6 md:h-6 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full opacity-60 animate-bounce" style={{ animationDelay: '1s' }}></div>
            <div className="absolute -bottom-4 -right-6 w-8 h-8 md:w-10 md:h-10 bg-gradient-to-r from-cyan-400 to-pink-400 rounded-full opacity-60 animate-bounce" style={{ animationDelay: '1.5s' }}></div>
          </div>
          
          {/* 副标题 */}
          <p className="text-white text-lg md:text-xl lg:text-2xl font-semibold drop-shadow-2xl opacity-90 tracking-wide">
            🎮 休闲益智 · 萌趣无限 🎮
          </p>
        </div>

        {/* 游戏控制面板 */}
        <div className="mb-4 md:mb-6">
          <GameControls
            gameState={gameState}
            levelConfig={levelConfig}
            onStart={startGame}
            onPause={togglePause}
            onRestart={restartGame}
            onHint={() => usePowerUp('hint')}
            onShuffle={() => usePowerUp('shuffle')}
            onNextLevel={nextLevel}
          />
        </div>

        {/* 道具面板 */}
        {gameState.powerUps.length > 0 && (
          <div className="mb-4 md:mb-6">
            <PowerUpPanel
              powerUps={gameState.powerUps}
              onUsePowerUp={usePowerUp}
              disabled={!gameState.isPlaying || gameState.isPaused}
            />
          </div>
        )}

        {/* 爆破模式提示 */}
        {bombMode && (
          <div className="mb-4 text-center">
            <div className="inline-block bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg animate-pulse">
              💣 爆破模式激活 - 点击任意位置进行爆破！
            </div>
          </div>
        )}

        {/* 游戏棋盘 */}
        <div className="flex justify-center mb-4 md:mb-6">
          <GameBoard
            tiles={gameState.tiles}
            obstacles={gameState.obstacles}
            onTileClick={handleTileClick}
            onObstacleClick={handleObstacleClick}
            hintTiles={hintTiles}
            levelConfig={levelConfig}
          />
        </div>

        {/* 目标进度 */}
        <div className="mb-4 md:mb-6 max-w-md mx-auto">
          <div className="bg-white bg-opacity-90 rounded-lg shadow-md p-4 backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">关卡目标</h3>
            <p className="text-gray-600 mb-2">{gameState.objective.description}</p>
            
            {/* 进度条 */}
            <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
              <div 
                className="bg-gradient-to-r from-green-400 to-blue-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${gameState.objectiveProgress * 100}%` }}
              />
            </div>
            
            <div className="flex justify-between text-sm text-gray-600">
              <span>进度: {Math.round(gameState.objectiveProgress * 100)}%</span>
              {gameState.movesLeft !== undefined && (
                <span>剩余步数: {gameState.movesLeft}</span>
              )}
            </div>
          </div>
        </div>

        {/* 游戏说明 */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-white bg-opacity-90 rounded-lg shadow-md p-4 md:p-6 backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">游戏规则</h3>
            <ul className="text-gray-600 space-y-2 text-sm">
              <li>• 点击两个相同的图案进行配对消除</li>
              <li>• 连接路径不能超过两个转弯</li>
              <li>• 连接路径上不能有其他方块阻挡</li>
              <li>• 在时间限制内完成关卡目标即可获胜</li>
              <li>• 使用道具可以获得额外帮助</li>
              <li>• 🔄 智能洗牌：当没有可消除方块时会自动重新排列</li>
              <li>• 🪨 岩石：无法摧毁的固定障碍物</li>
              <li>• 📦 木箱：可通过相邻匹配摧毁</li>
              <li>• ❄️ 冰块：需要两次匹配才能摧毁</li>
              <li>• 🔗 链条：摧毁一个会连带摧毁相邻链条</li>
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