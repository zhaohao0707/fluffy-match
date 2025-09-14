import { GameState, LevelConfig } from '@/types/game';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Play, Pause, RotateCcw, Lightbulb, Shuffle, Trophy, Clock, Target } from 'lucide-react';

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
    <div className="flex flex-col gap-6">
      {/* 游戏信息面板 - 高级设计版 */}
      <div className="flex flex-wrap gap-4 justify-center">
        {/* 关卡信息 */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
          <Card className="relative bg-gradient-to-br from-purple-500 via-purple-600 to-pink-600 text-white border-0 shadow-2xl transform hover:scale-105 transition-all duration-300">
            <CardContent className="px-4 py-3 flex items-center gap-3">
              <div className="bg-white bg-opacity-20 rounded-full p-2 backdrop-blur-sm">
                <Target className="w-5 h-5 text-white drop-shadow-lg" />
              </div>
              <div className="text-center">
                <div className="text-xs opacity-90 font-medium tracking-wide">关卡</div>
                <div className="text-xl font-bold drop-shadow-lg">{levelConfig.level}</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 得分 */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
          <Card className="relative bg-gradient-to-br from-blue-500 via-blue-600 to-cyan-600 text-white border-0 shadow-2xl transform hover:scale-105 transition-all duration-300">
            <CardContent className="px-4 py-3 flex items-center gap-3">
              <div className="bg-white bg-opacity-20 rounded-full p-2 backdrop-blur-sm">
                <Trophy className="w-5 h-5 text-yellow-300 drop-shadow-lg" />
              </div>
              <div className="text-center">
                <div className="text-xs opacity-90 font-medium tracking-wide">得分</div>
                <div className="text-xl font-bold drop-shadow-lg">{gameState.score}</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 剩余时间 */}
        <div className="relative group">
          <div className={`absolute -inset-1 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt ${
            gameState.timeLeft <= 30 
              ? 'bg-gradient-to-r from-red-600 via-orange-600 to-red-600' 
              : 'bg-gradient-to-r from-green-600 via-emerald-600 to-green-600'
          }`}></div>
          <Card className={`relative text-white border-0 shadow-2xl transform hover:scale-105 transition-all duration-300 ${
            gameState.timeLeft <= 30 
              ? 'bg-gradient-to-br from-red-500 via-red-600 to-orange-600' 
              : 'bg-gradient-to-br from-green-500 via-green-600 to-emerald-600'
          }`}>
            <CardContent className="px-4 py-3 flex items-center gap-3">
              <div className="bg-white bg-opacity-20 rounded-full p-2 backdrop-blur-sm">
                <Clock className={`w-5 h-5 drop-shadow-lg ${gameState.timeLeft <= 30 ? 'text-yellow-300 animate-pulse' : 'text-white'}`} />
              </div>
              <div className="text-center">
                <div className="text-xs opacity-90 font-medium tracking-wide">时间</div>
                <div className="text-xl font-bold drop-shadow-lg">{formatTime(gameState.timeLeft)}</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 打乱倒计时 */}
        {levelConfig.shuffleInterval && gameState.shuffleTimeLeft && (
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
            <Card className="relative bg-gradient-to-br from-indigo-500 via-indigo-600 to-purple-600 text-white border-0 shadow-2xl transform hover:scale-105 transition-all duration-300">
              <CardContent className="px-4 py-3 flex items-center gap-3">
                <div className="bg-white bg-opacity-20 rounded-full p-2 backdrop-blur-sm">
                  <Shuffle className="w-5 h-5 text-white drop-shadow-lg animate-spin" style={{ animationDuration: '3s' }} />
                </div>
                <div className="text-center">
                  <div className="text-xs opacity-90 font-medium tracking-wide">打乱</div>
                  <div className="text-xl font-bold drop-shadow-lg">{gameState.shuffleTimeLeft}s</div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* 控制按钮 - 高级设计版 */}
      <div className="flex flex-wrap gap-3 justify-center">
        {!gameState.isPlaying ? (
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
            <Button 
              onClick={onStart} 
              className="relative bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-3 shadow-2xl transform hover:scale-105 transition-all duration-300 border-0"
              disabled={gameState.gameOver || gameState.gameWon}
            >
              <Play className="w-5 h-5 mr-2" />
              开始游戏
            </Button>
          </div>
        ) : (
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-600 to-orange-600 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
            <Button 
              onClick={onPause} 
              className="relative bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white px-8 py-3 shadow-2xl transform hover:scale-105 transition-all duration-300 border-0"
            >
              <Pause className="w-5 h-5 mr-2" />
              {gameState.isPaused ? '继续' : '暂停'}
            </Button>
          </div>
        )}

        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
          <Button 
            onClick={onRestart} 
            className="relative bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white px-8 py-3 shadow-2xl transform hover:scale-105 transition-all duration-300 border-0"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            重新开始
          </Button>
        </div>

        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
          <Button 
            onClick={onHint} 
            className="relative bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white px-8 py-3 shadow-2xl transform hover:scale-105 transition-all duration-300 border-0 disabled:opacity-50 disabled:transform-none disabled:shadow-none"
            disabled={!gameState.isPlaying || gameState.isPaused}
          >
            <Lightbulb className="w-5 h-5 mr-2" />
            提示
          </Button>
        </div>

        {onShuffle && levelConfig.shuffleInterval && (
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-600 to-red-600 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
            <Button 
              onClick={onShuffle} 
              className="relative bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white px-8 py-3 shadow-2xl transform hover:scale-105 transition-all duration-300 border-0 disabled:opacity-50 disabled:transform-none disabled:shadow-none"
              disabled={!gameState.isPlaying || gameState.isPaused}
            >
              <Shuffle className="w-5 h-5 mr-2" />
              打乱
            </Button>
          </div>
        )}

        {gameState.gameWon && onNextLevel && levelConfig.level < 5 && (
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
            <Button 
              onClick={onNextLevel} 
              className="relative bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white px-8 py-3 shadow-2xl transform hover:scale-105 transition-all duration-300 border-0 animate-bounce"
            >
              下一关 →
            </Button>
          </div>
        )}
      </div>

      {/* 游戏状态提示 */}
      {gameState.gameWon && (
        <div className="text-center p-6 bg-gradient-to-r from-green-100 via-emerald-100 to-green-100 border-2 border-green-300 rounded-2xl shadow-2xl backdrop-blur-sm">
          <h3 className="text-2xl font-bold text-green-800 mb-3">🎉 恭喜通关！</h3>
          <p className="text-green-700 text-lg">
            关卡 {levelConfig.level} 完成！得分：{gameState.score}
          </p>
          {levelConfig.level >= 5 && (
            <p className="text-green-600 mt-2 font-semibold">🏆 您已完成所有关卡！</p>
          )}
        </div>
      )}

      {gameState.gameOver && (
        <div className="text-center p-6 bg-gradient-to-r from-red-100 via-pink-100 to-red-100 border-2 border-red-300 rounded-2xl shadow-2xl backdrop-blur-sm">
          <h3 className="text-2xl font-bold text-red-800 mb-3">😔 游戏结束</h3>
          <p className="text-red-700 text-lg">
            时间到了或没有可消除的方块了，再试一次吧！
          </p>
        </div>
      )}

      {gameState.isPaused && (
        <div className="text-center p-6 bg-gradient-to-r from-yellow-100 via-amber-100 to-yellow-100 border-2 border-yellow-300 rounded-2xl shadow-2xl backdrop-blur-sm">
          <h3 className="text-2xl font-bold text-yellow-800">⏸️ 游戏已暂停</h3>
        </div>
      )}
    </div>
  );
}