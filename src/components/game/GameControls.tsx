import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Play, Pause, RotateCcw, Lightbulb, Trophy, Clock } from 'lucide-react';
import { GameState } from '@/types/game';

interface GameControlsProps {
  gameState: GameState;
  onStart: () => void;
  onPause: () => void;
  onRestart: () => void;
  onHint: () => void;
}

export default function GameControls({ 
  gameState, 
  onStart, 
  onPause, 
  onRestart, 
  onHint 
}: GameControlsProps) {
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-4">
      {/* 游戏信息 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <CardContent className="p-4 flex items-center justify-center space-x-2">
            <Trophy className="w-5 h-5" />
            <div className="text-center">
              <div className="text-sm opacity-90">得分</div>
              <div className="text-xl font-bold">{gameState.score}</div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
          <CardContent className="p-4 flex items-center justify-center space-x-2">
            <Clock className="w-5 h-5" />
            <div className="text-center">
              <div className="text-sm opacity-90">剩余时间</div>
              <div className="text-xl font-bold">{formatTime(gameState.timeLeft)}</div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
          <CardContent className="p-4 flex items-center justify-center space-x-2">
            <div className="text-center">
              <div className="text-sm opacity-90">关卡</div>
              <div className="text-xl font-bold">{gameState.level}</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 游戏控制按钮 */}
      <div className="flex flex-wrap gap-2 justify-center">
        {!gameState.isPlaying ? (
          <Button 
            onClick={onStart}
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-2"
            size="lg"
          >
            <Play className="w-4 h-4 mr-2" />
            开始游戏
          </Button>
        ) : (
          <Button 
            onClick={onPause}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2"
            size="lg"
          >
            <Pause className="w-4 h-4 mr-2" />
            {gameState.isPaused ? '继续' : '暂停'}
          </Button>
        )}

        <Button 
          onClick={onRestart}
          variant="outline"
          className="border-2 border-blue-500 text-blue-500 hover:bg-blue-50 px-6 py-2"
          size="lg"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          重新开始
        </Button>

        <Button 
          onClick={onHint}
          disabled={!gameState.isPlaying || gameState.isPaused}
          variant="outline"
          className="border-2 border-orange-500 text-orange-500 hover:bg-orange-50 px-6 py-2 disabled:opacity-50"
          size="lg"
        >
          <Lightbulb className="w-4 h-4 mr-2" />
          提示
        </Button>
      </div>

      {/* 游戏状态提示 */}
      {gameState.gameOver && (
        <Card className="bg-red-50 border-red-200">
          <CardContent className="p-4 text-center">
            <div className="text-red-600 font-semibold text-lg">游戏结束！</div>
            <div className="text-red-500 mt-1">时间用完了，再试一次吧！</div>
          </CardContent>
        </Card>
      )}

      {gameState.gameWon && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-4 text-center">
            <div className="text-green-600 font-semibold text-lg">恭喜通关！</div>
            <div className="text-green-500 mt-1">
              最终得分：{gameState.score} 分
            </div>
          </CardContent>
        </Card>
      )}

      {gameState.isPaused && gameState.isPlaying && (
        <Card className="bg-yellow-50 border-yellow-200">
          <CardContent className="p-4 text-center">
            <div className="text-yellow-600 font-semibold">游戏已暂停</div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}