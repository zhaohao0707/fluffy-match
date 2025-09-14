import { GameState, LevelConfig } from '@/types/game';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Play, Pause, RotateCcw, Lightbulb, Shuffle } from 'lucide-react';

interface GameControlsProps {
  gameState: GameState;
  levelConfig: LevelConfig;
  onStart: () => void;
  onPause: () => void;
  onRestart: () => void;
  onHint: () => void;
  onShuffle?: () => void;
  onNextLevel?: () => void;
}

export default function GameControls({
  gameState,
  levelConfig,
  onStart,
  onPause,
  onRestart,
  onHint,
  onShuffle,
  onNextLevel
}: GameControlsProps) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col gap-4">
      {/* 游戏信息面板 */}
      <div className="flex flex-wrap gap-3 justify-center">
        {/* 关卡信息 */}
        <Card className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
          <CardContent className="px-4 py-2">
            <div className="text-center">
              <div className="text-xs opacity-90">关卡</div>
              <div className="text-lg font-bold">{levelConfig.level}</div>
            </div>
          </CardContent>
        </Card>

        {/* 得分 */}
        <Card className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-0">
          <CardContent className="px-4 py-2">
            <div className="text-center">
              <div className="text-xs opacity-90">得分</div>
              <div className="text-lg font-bold">{gameState.score}</div>
            </div>
          </CardContent>
        </Card>

        {/* 剩余时间 */}
        <Card className={`bg-gradient-to-r ${
          gameState.timeLeft <= 30 
            ? 'from-red-500 to-orange-500' 
            : 'from-green-500 to-emerald-500'
        } text-white border-0`}>
          <CardContent className="px-4 py-2">
            <div className="text-center">
              <div className="text-xs opacity-90">时间</div>
              <div className="text-lg font-bold">{formatTime(gameState.timeLeft)}</div>
            </div>
          </CardContent>
        </Card>

        {/* 主题信息 */}
        <Card className="bg-gradient-to-r from-amber-500 to-yellow-500 text-white border-0">
          <CardContent className="px-4 py-2">
            <div className="text-center">
              <div className="text-xs opacity-90">主题</div>
              <div className="text-sm font-bold">{levelConfig.theme.name}</div>
            </div>
          </CardContent>
        </Card>

        {/* 打乱倒计时 */}
        {levelConfig.shuffleInterval && gameState.shuffleTimeLeft && (
          <Card className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white border-0">
            <CardContent className="px-4 py-2">
              <div className="text-center">
                <div className="text-xs opacity-90">打乱</div>
                <div className="text-lg font-bold">{gameState.shuffleTimeLeft}s</div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* 控制按钮 */}
      <div className="flex flex-wrap gap-2 justify-center">
        {!gameState.isPlaying ? (
          <Button 
            onClick={onStart} 
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-2"
            disabled={gameState.gameOver || gameState.gameWon}
          >
            <Play className="w-4 h-4 mr-2" />
            开始游戏
          </Button>
        ) : (
          <Button 
            onClick={onPause} 
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2"
          >
            <Pause className="w-4 h-4 mr-2" />
            {gameState.isPaused ? '继续' : '暂停'}
          </Button>
        )}

        <Button 
          onClick={onRestart} 
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          重新开始
        </Button>

        <Button 
          onClick={onHint} 
          className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-2"
          disabled={!gameState.isPlaying || gameState.isPaused}
        >
          <Lightbulb className="w-4 h-4 mr-2" />
          提示
        </Button>

        {onShuffle && levelConfig.shuffleInterval && (
          <Button 
            onClick={onShuffle} 
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2"
            disabled={!gameState.isPlaying || gameState.isPaused}
          >
            <Shuffle className="w-4 h-4 mr-2" />
            打乱
          </Button>
        )}

        {gameState.gameWon && onNextLevel && (
          <Button 
            onClick={onNextLevel} 
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2"
          >
            下一关
          </Button>
        )}
      </div>

      {/* 游戏状态提示 */}
      {gameState.gameWon && (
        <div className="text-center p-4 bg-green-100 border border-green-300 rounded-lg">
          <h3 className="text-lg font-bold text-green-800 mb-2">🎉 恭喜通关！</h3>
          <p className="text-green-700">
            关卡 {levelConfig.level} 完成！得分：{gameState.score}
          </p>
        </div>
      )}

      {gameState.gameOver && (
        <div className="text-center p-4 bg-red-100 border border-red-300 rounded-lg">
          <h3 className="text-lg font-bold text-red-800 mb-2">😔 游戏结束</h3>
          <p className="text-red-700">
            时间到了或没有可消除的方块了，再试一次吧！
          </p>
        </div>
      )}

      {gameState.isPaused && (
        <div className="text-center p-4 bg-yellow-100 border border-yellow-300 rounded-lg">
          <h3 className="text-lg font-bold text-yellow-800">⏸️ 游戏已暂停</h3>
        </div>
      )}
    </div>
  );
}