import { GameState, LevelConfig } from '@/types/game';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Play, Pause, RotateCcw, Lightbulb, Shuffle, Trophy, Clock, Target, Palette } from 'lucide-react';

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
      {/* 游戏信息面板 - 立体美化版 */}
      <div className="flex flex-wrap gap-2 justify-center">
        {/* 关卡信息 */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg transform translate-x-1 translate-y-1"></div>
          <Card className="relative bg-gradient-to-br from-purple-500 to-pink-500 text-white border-0 shadow-lg transform hover:scale-105 transition-transform">
            <CardContent className="px-3 py-2 flex items-center gap-2">
              <div className="bg-white bg-opacity-20 rounded-full p-1">
                <Target className="w-3 h-3" />
              </div>
              <div className="text-center">
                <div className="text-xs opacity-90 font-medium">关卡</div>
                <div className="text-sm font-bold">{levelConfig.level}</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 得分 */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-lg transform translate-x-1 translate-y-1"></div>
          <Card className="relative bg-gradient-to-br from-blue-500 to-cyan-500 text-white border-0 shadow-lg transform hover:scale-105 transition-transform">
            <CardContent className="px-3 py-2 flex items-center gap-2">
              <div className="bg-white bg-opacity-20 rounded-full p-1">
                <Trophy className="w-3 h-3" />
              </div>
              <div className="text-center">
                <div className="text-xs opacity-90 font-medium">得分</div>
                <div className="text-sm font-bold">{gameState.score}</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 剩余时间 */}
        <div className="relative">
          <div className={`absolute inset-0 rounded-lg transform translate-x-1 translate-y-1 ${
            gameState.timeLeft <= 30 
              ? 'bg-gradient-to-br from-red-600 to-orange-600' 
              : 'bg-gradient-to-br from-green-600 to-emerald-600'
          }`}></div>
          <Card className={`relative text-white border-0 shadow-lg transform hover:scale-105 transition-transform ${
            gameState.timeLeft <= 30 
              ? 'bg-gradient-to-br from-red-500 to-orange-500' 
              : 'bg-gradient-to-br from-green-500 to-emerald-500'
          }`}>
            <CardContent className="px-3 py-2 flex items-center gap-2">
              <div className="bg-white bg-opacity-20 rounded-full p-1">
                <Clock className="w-3 h-3" />
              </div>
              <div className="text-center">
                <div className="text-xs opacity-90 font-medium">时间</div>
                <div className="text-sm font-bold">{formatTime(gameState.timeLeft)}</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 打乱倒计时 */}
        {levelConfig.shuffleInterval && gameState.shuffleTimeLeft && (
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg transform translate-x-1 translate-y-1"></div>
            <Card className="relative bg-gradient-to-br from-indigo-500 to-purple-500 text-white border-0 shadow-lg transform hover:scale-105 transition-transform">
              <CardContent className="px-3 py-2 flex items-center gap-2">
                <div className="bg-white bg-opacity-20 rounded-full p-1">
                  <Shuffle className="w-3 h-3" />
                </div>
                <div className="text-center">
                  <div className="text-xs opacity-90 font-medium">打乱</div>
                  <div className="text-sm font-bold">{gameState.shuffleTimeLeft}s</div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* 控制按钮 */}
      <div className="flex flex-wrap gap-2 justify-center">
        {!gameState.isPlaying ? (
          <Button 
            onClick={onStart} 
            className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-6 py-2 shadow-lg transform hover:scale-105 transition-all"
            disabled={gameState.gameOver || gameState.gameWon}
          >
            <Play className="w-4 h-4 mr-2" />
            开始游戏
          </Button>
        ) : (
          <Button 
            onClick={onPause} 
            className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white px-6 py-2 shadow-lg transform hover:scale-105 transition-all"
          >
            <Pause className="w-4 h-4 mr-2" />
            {gameState.isPaused ? '继续' : '暂停'}
          </Button>
        )}

        <Button 
          onClick={onRestart} 
          className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-6 py-2 shadow-lg transform hover:scale-105 transition-all"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          重新开始
        </Button>

        <Button 
          onClick={onHint} 
          className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white px-6 py-2 shadow-lg transform hover:scale-105 transition-all disabled:opacity-50 disabled:transform-none"
          disabled={!gameState.isPlaying || gameState.isPaused}
        >
          <Lightbulb className="w-4 h-4 mr-2" />
          提示
        </Button>

        {onShuffle && levelConfig.shuffleInterval && (
          <Button 
            onClick={onShuffle} 
            className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-2 shadow-lg transform hover:scale-105 transition-all disabled:opacity-50 disabled:transform-none"
            disabled={!gameState.isPlaying || gameState.isPaused}
          >
            <Shuffle className="w-4 h-4 mr-2" />
            打乱
          </Button>
        )}

        {gameState.gameWon && onNextLevel && (
          <Button 
            onClick={onNextLevel} 
            className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white px-6 py-2 shadow-lg transform hover:scale-105 transition-all animate-pulse"
          >
            下一关 →
          </Button>
        )}
      </div>

      {/* 游戏状态提示 */}
      {gameState.gameWon && (
        <div className="text-center p-4 bg-gradient-to-r from-green-100 to-emerald-100 border border-green-300 rounded-lg shadow-lg">
          <h3 className="text-lg font-bold text-green-800 mb-2">🎉 恭喜通关！</h3>
          <p className="text-green-700">
            关卡 {levelConfig.level} 完成！得分：{gameState.score}
          </p>
        </div>
      )}

      {gameState.gameOver && (
        <div className="text-center p-4 bg-gradient-to-r from-red-100 to-pink-100 border border-red-300 rounded-lg shadow-lg">
          <h3 className="text-lg font-bold text-red-800 mb-2">😔 游戏结束</h3>
          <p className="text-red-700">
            时间到了或没有可消除的方块了，再试一次吧！
          </p>
        </div>
      )}

      {gameState.isPaused && (
        <div className="text-center p-4 bg-gradient-to-r from-yellow-100 to-amber-100 border border-yellow-300 rounded-lg shadow-lg">
          <h3 className="text-lg font-bold text-yellow-800">⏸️ 游戏已暂停</h3>
        </div>
      )}
    </div>
  );
}