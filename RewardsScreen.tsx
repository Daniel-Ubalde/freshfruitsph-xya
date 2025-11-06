import { ChevronLeft, Gift, Star } from 'lucide-react';
import { Progress } from './ui/progress';

interface RewardsScreenProps {
  onBack: () => void;
}

export function RewardsScreen({ onBack }: RewardsScreenProps) {
  const points = 450;
  const nextRewardAt = 500;
  const progress = (points / nextRewardAt) * 100;

  return (
    <div className="h-full flex flex-col bg-gray-100">
      {/* Header */}
      <div className="bg-red-600 p-6 rounded-b-3xl shadow-lg">
        <button onClick={onBack} className="text-white mb-6">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-white mb-1">Rewards</h2>
        <p className="text-white/80 text-sm">Earn points with every order</p>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        {/* Points Card */}
        <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-2xl p-6 mb-4 shadow-lg text-white">
          <div className="flex items-center gap-2 mb-4">
            <Star size={24} className="fill-white" />
            <span className="text-sm opacity-90">Your Points</span>
          </div>
          <h1 className="text-5xl mb-4">{points}</h1>
          <div className="space-y-2">
            <div className="flex justify-between text-sm opacity-90">
              <span>{points} / {nextRewardAt} points</span>
              <span>{nextRewardAt - points} to next reward</span>
            </div>
            <Progress value={progress} className="h-2 bg-white/20" />
          </div>
        </div>

        {/* How to Earn */}
        <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <h3 className="text-gray-800 mb-4">How to Earn Points</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-red-600">10</span>
              </div>
              <div>
                <p className="text-gray-800">Per dollar spent</p>
                <p className="text-gray-500 text-sm">On every purchase</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-red-600">50</span>
              </div>
              <div>
                <p className="text-gray-800">First order bonus</p>
                <p className="text-gray-500 text-sm">Welcome gift</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-red-600">100</span>
              </div>
              <div>
                <p className="text-gray-800">Refer a friend</p>
                <p className="text-gray-500 text-sm">When they make their first order</p>
              </div>
            </div>
          </div>
        </div>

        {/* Available Rewards */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="text-gray-800 mb-4">Available Rewards</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-red-50 rounded-xl">
              <div className="flex items-center gap-3">
                <Gift size={24} className="text-red-600" />
                <div>
                  <p className="text-gray-800">₱50 Off</p>
                  <p className="text-gray-500 text-sm">500 points</p>
                </div>
              </div>
              <button className="text-red-600 text-sm px-4 py-2 bg-white rounded-full">
                Redeem
              </button>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-100 rounded-xl opacity-50">
              <div className="flex items-center gap-3">
                <Gift size={24} className="text-gray-600" />
                <div>
                  <p className="text-gray-800">₱100 Off</p>
                  <p className="text-gray-500 text-sm">1000 points</p>
                </div>
              </div>
              <span className="text-gray-500 text-sm">Locked</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-100 rounded-xl opacity-50">
              <div className="flex items-center gap-3">
                <Gift size={24} className="text-gray-600" />
                <div>
                  <p className="text-gray-800">Free Delivery</p>
                  <p className="text-gray-500 text-sm">750 points</p>
                </div>
              </div>
              <span className="text-gray-500 text-sm">Locked</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
