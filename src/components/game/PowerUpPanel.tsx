import { PowerUp } from '@/types/game';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Lightbulb, Shuffle, Bomb } from 'lucide-react';

interface PowerUpPanelProps {
  powerUps: PowerUp[];
  onUsePowerUp: (type: PowerUp['type']) => void;
  disabled?: boolean;
}

export default function PowerUpPanel({ powerUps, onUsePowerUp, disabled = false }: PowerUpPanelProps) {
  const getPowerUpIcon = (type: PowerUp['type']) => {
    switch (type) {
      case 'hint':
        return <Lightbulb className="w-5 h-5" />;
      case 'shuffle':
        return <Shuffle className="w-5 h-5" />;
      case 'bomb':
        return <Bomb className="w-5 h-5" />;
      default:
        return null;
    }
  };

  const getPowerUpName = (type: PowerUp['type']) => {
    switch (type) {
      case 'hint':
        return '提示';
      case 'shuffle':
        return '洗牌';
      case 'bomb':
        return '爆破';
      default:
        return '';
    }
  };

  const getPowerUpColor = (type: PowerUp['type']) => {
    switch (type) {
      case 'hint':
        return 'from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600';
      case 'shuffle':
        return 'from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600';
      case 'bomb':
        return 'from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {powerUps.map((powerUp) => (
        <div key={powerUp.type} className="relative group">
          <div className={`absolute -inset-0.5 bg-gradient-to-r ${getPowerUpColor(powerUp.type)} rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-300`}></div>
          <Card className="relative bg-white border-0 shadow-lg">
            <CardContent className="p-3">
              <Button
                onClick={() => onUsePowerUp(powerUp.type)}
                disabled={disabled || powerUp.count <= 0}
                className={`bg-gradient-to-r ${getPowerUpColor(powerUp.type)} text-white px-4 py-2 shadow-lg transform hover:scale-105 transition-all duration-300 border-0 disabled:opacity-50 disabled:transform-none disabled:shadow-none`}
              >
                {getPowerUpIcon(powerUp.type)}
                <span className="ml-2">{getPowerUpName(powerUp.type)}</span>
                <span className="ml-2 bg-white bg-opacity-20 px-2 py-1 rounded-full text-xs font-bold">
                  {powerUp.count}
                </span>
              </Button>
            </CardContent>
          </Card>
        </div>
      ))}
    </div>
  );
}