import { useState, useEffect, useCallback } from 'react';
import { GameState, GameTile, PathPoint } from '@/types/game';
import { 
  generateGameBoard, 
  canConnect, 
  getHint, 
  isGameComplete, 
  hasAvailableMoves,
  GAME_CONFIG 
} from '@/utils/gameLogic';
import GameBoard from '@/components/game/GameBoard';
import GameControls from '@/components/game/GameControls';
import { useToast } from '@/hooks/use-toast';

export default function PetLinkGame() {
  const { toast } = useToast();
  
  const [gameState, setGameState] = useState<GameState>({
    tiles: [],
    score: 0,
    timeLeft: GAME_CONFIG.INITIAL_TIME,
    isPlaying: false,
    isPaused: false,
    selectedTiles: [],
    level: 1,
    gameOver: false,
    gameWon: false,
  });

  const [hintTiles, setHintTiles] = useState<[GameTile, GameTile] | null>(null);
  const [connectionPath, setConnectionPath] = useState<PathPoint[] | null>(null);
  const [connectionTiles, setConnectionTiles] = useState<[GameTile, GameTile] | null>(null);

  // 初始化游戏
  const initializeGame = useCallback(() => {
    const tiles = generateGameBoard();
    setGameState(prev => ({
      ...prev,
      tiles,
      score: 0,
      timeLeft: GAME_CONFIG.INITIAL_TIME,
      isPlaying: false,
      isPaused: false,
      selectedTiles: [],
      gameOver: false,
      gameWon: false,
    }));
    setHintTiles(null);
    setConnectionPath(null);
  }, []);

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
    initializeGame();
    toast({
      title: "游戏重新开始",
      description: "新的挑战开始了！",
    });
  }, [initializeGame, toast]);

  // 显示提示
  const showHint = useCallback(() => {
    const hint = getHint(gameState.tiles);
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
  }, [gameState.tiles, toast]);

  // 处理方块点击
  const handleTileClick = useCallback((tile: GameTile) => {
    if (!gameState.isPlaying || gameState.isPaused || tile.isMatched) {
      return;
    }

    setHintTiles(null); // 清除提示
    setConnectionPath(null); // 清除连接线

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
      } else {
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
          const connectionResult = canConnect(tile1, tile2, newTiles);
          
          if (connectionResult && Array.isArray(connectionResult)) {
            // 可以连接，显示连接线
            setConnectionPath(connectionResult);
            setConnectionTiles([tile1, tile2]);
            
            // 延迟消除方块，让玩家看到连接线
            setTimeout(() => {
              setGameState(currentState => {
                const updatedTiles = currentState.tiles.map(t => ({ ...t }));
                const tile1Index = updatedTiles.findIndex(t => t.id === tile1.id);
                const tile2Index = updatedTiles.findIndex(t => t.id === tile2.id);
                
                if (tile1Index !== -1 && tile2Index !== -1) {
                  updatedTiles[tile1Index].isMatched = true;
                  updatedTiles[tile1Index].isSelected = false;
                  updatedTiles[tile2Index].isMatched = true;
                  updatedTiles[tile2Index].isSelected = false;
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
                if (!hasAvailableMoves(updatedTiles)) {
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
            }, 800); // 显示连接线800毫秒

            return {
              ...prev,
              tiles: newTiles,
              selectedTiles: newSelectedTiles,
            };
          } else {
            // 不能连接，清除选择
            newSelectedTiles.forEach(selectedTile => {
              const tileIndex = newTiles.findIndex(t => t.id === selectedTile.id);
              if (tileIndex !== -1) {
                newTiles[tileIndex].isSelected = false;
              }
            });
            
            toast({
              title: "无法连接",
              description: "这两个方块无法连接！",
              variant: "destructive",
            });

            return {
              ...prev,
              tiles: newTiles,
              selectedTiles: [],
            };
          }
        }
      }

      return {
        ...prev,
        tiles: newTiles,
        selectedTiles: newSelectedTiles,
      };
    });
  }, [gameState.isPlaying, gameState.isPaused, toast]);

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

  // 初始化游戏
  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* 游戏标题 */}
        <div className="text-center mb-6">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent mb-2">
            萌宠连连看
          </h1>
          <p className="text-gray-600 text-lg">
            找到相同的萌宠并连接它们，挑战你的观察力和反应速度！
          </p>
        </div>

        {/* 游戏控制面板 */}
        <div className="mb-6">
          <GameControls
            gameState={gameState}
            onStart={startGame}
            onPause={togglePause}
            onRestart={restartGame}
            onHint={showHint}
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
          />
        </div>

        {/* 游戏说明 */}
        <div className="mt-8 max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">游戏规则</h3>
            <ul className="text-gray-600 space-y-2 text-sm">
              <li>• 点击两个相同的萌宠图案进行配对消除</li>
              <li>• 连接路径不能超过两个转弯</li>
              <li>• 连接路径上不能有其他方块阻挡</li>
              <li>• 在时间限制内消除所有方块即可获胜</li>
              <li>• 使用提示功能可以找到可消除的方块对</li>
              <li>• 成功连接时会显示蓝色连接线动画</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}