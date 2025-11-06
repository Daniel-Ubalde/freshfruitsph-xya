import { ChevronLeft, MapPin, Heart, Settings, LogOut, Package } from 'lucide-react';
import { User, Screen } from '../App';
import { Button } from './ui/button';
import { Separator } from './ui/separator';

interface AccountScreenProps {
  user: User | null;
  onBack: () => void;
  onLogout: () => void;
  onNavigate: (screen: Screen) => void;
  dailyCode: string;
}

export function AccountScreen({ user, onBack, onLogout, onNavigate, dailyCode }: AccountScreenProps) {
  return (
    <div className="h-full flex flex-col bg-gray-100">
      {/* Header */}
      <div className="bg-red-600 p-4 sm:p-6 rounded-b-3xl shadow-lg">
        <button onClick={onBack} className="text-white mb-4">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-white mb-6">Account</h2>
        
        {/* Profile */}
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg">
            <span className="text-red-600 text-2xl">{user?.name.charAt(0) || 'U'}</span>
          </div>
          <div>
            <h3 className="text-white">{user?.name || 'Guest User'}</h3>
            <p className="text-white/80 text-sm">{user?.email || 'guest@freshly.com'}</p>
            {user && (
              <p className="text-white/70 text-xs mt-1">
                {user.accountType === 'work' ? '🏢 Work Account' : '👤 Customer'}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex-1 p-4 sm:p-6 space-y-3 overflow-y-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <button 
            onClick={() => onNavigate('locations')}
            className="bg-white rounded-2xl p-4 flex flex-col items-center gap-2 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
              <MapPin size={20} className="text-red-600" />
            </div>
            <span className="text-xs text-gray-600 text-center">Locations</span>
          </button>
          
          <button 
            onClick={() => onNavigate('favorites')}
            className="bg-white rounded-2xl p-4 flex flex-col items-center gap-2 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
              <Heart size={20} className="text-red-600" />
            </div>
            <span className="text-xs text-gray-600 text-center">Favorites</span>
          </button>
          
          <button 
            onClick={() => onNavigate('settings')}
            className="bg-white rounded-2xl p-4 flex flex-col items-center gap-2 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
              <Settings size={20} className="text-red-600" />
            </div>
            <span className="text-xs text-gray-600 text-center">Settings</span>
          </button>
        </div>

        {/* Track Orders Button */}
        {user?.accountType === 'customer' && (
          <Button
            onClick={() => onNavigate('tracking')}
            className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-2xl py-6 shadow-lg"
          >
            <Package size={20} className="mr-2" />
            Track My Orders
          </Button>
        )}

        {/* App Info */}
        <div className="bg-white rounded-2xl p-4 text-center shadow-sm">
          <h3 className="text-red-600 text-2xl mb-1">Freshly</h3>
          <p className="text-gray-500 text-sm">Your fresh fruit at doorstep</p>
          
          {/* Daily Code - Only for Admin */}
          {user?.email === 'mwubalde73@yahoo.com' && (
            <>
              <Separator className="my-4" />
              <div className="bg-red-50 rounded-lg p-3 border border-red-200">
                <p className="text-gray-600 text-xs mb-1">Daily Verification Code</p>
                <p className="text-red-600 text-2xl tracking-wider">{dailyCode}</p>
                <p className="text-gray-400 text-xs mt-1">Valid for today only</p>
              </div>
            </>
          )}
          
          <Separator className="my-4" />
          <p className="text-gray-400 text-xs">Version 1.0.0</p>
        </div>

        {/* Logout Button */}
        <Button
          onClick={onLogout}
          variant="outline"
          className="w-full border-2 border-red-600 text-red-600 hover:bg-red-50 rounded-full py-6"
        >
          <LogOut size={20} className="mr-2" />
          Log Out
        </Button>
      </div>
    </div>
  );
}
