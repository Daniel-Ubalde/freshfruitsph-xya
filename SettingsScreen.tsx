import { useState } from 'react';
import { ChevronLeft, Bell, Globe, Lock, HelpCircle, Info, ChevronRight } from 'lucide-react';
import { User, UserPreferences } from '../App';
import { Switch } from './ui/switch';
import { Separator } from './ui/separator';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle 
} from './ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

interface SettingsScreenProps {
  user: User | null;
  preferences: UserPreferences;
  onBack: () => void;
  onChangePassword: (currentPassword: string, newPassword: string) => boolean;
  onUpdatePreferences: (prefs: Partial<UserPreferences>) => void;
}

export function SettingsScreen({ 
  user, 
  preferences,
  onBack, 
  onChangePassword,
  onUpdatePreferences
}: SettingsScreenProps) {
  const [showPasswordDialog, setShowPasswordDialog] = useState(false);
  const [showLanguageDialog, setShowLanguageDialog] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handlePasswordChange = () => {
    if (!newPassword || !currentPassword) {
      alert('Please fill in all fields');
      return;
    }

    if (newPassword !== confirmPassword) {
      alert('New passwords do not match');
      return;
    }

    if (newPassword.length < 6) {
      alert('Password must be at least 6 characters');
      return;
    }

    const success = onChangePassword(currentPassword, newPassword);
    if (success) {
      setShowPasswordDialog(false);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    }
  };

  const handleLanguageChange = (language: string) => {
    onUpdatePreferences({ language });
    setShowLanguageDialog(false);
  };

  return (
    <div className="h-full flex flex-col bg-gray-100">
      {/* Header */}
      <div className="bg-red-600 p-4 sm:p-6 rounded-b-3xl flex items-center justify-between shadow-lg">
        <button onClick={onBack} className="text-white">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-white">Settings</h2>
        <div className="w-6" />
      </div>

      {/* Content */}
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto">
        {/* Account Type Badge */}
        {user && (
          <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Account Type</p>
                <p className="text-gray-800">{user.accountType === 'work' ? 'Work Account' : 'Customer Account'}</p>
              </div>
              <div className={`px-3 py-1 rounded-full ${
                user.accountType === 'work' 
                  ? 'bg-blue-100 text-blue-600' 
                  : 'bg-green-100 text-green-600'
              }`}>
                {user.accountType === 'work' ? 'Staff' : 'Customer'}
              </div>
            </div>
          </div>
        )}

        {/* Notifications */}
        <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <h3 className="text-gray-800 mb-4">Notifications</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell size={20} className="text-gray-600" />
                <div>
                  <p className="text-gray-800">Push Notifications</p>
                  <p className="text-gray-500 text-sm">Get updates on orders</p>
                </div>
              </div>
              <Switch 
                checked={preferences.pushNotifications}
                onCheckedChange={(checked) => onUpdatePreferences({ pushNotifications: checked })}
              />
            </div>
            
            <Separator />
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell size={20} className="text-gray-600" />
                <div>
                  <p className="text-gray-800">Promotional Offers</p>
                  <p className="text-gray-500 text-sm">Get special deals</p>
                </div>
              </div>
              <Switch 
                checked={preferences.promotionalOffers}
                onCheckedChange={(checked) => onUpdatePreferences({ promotionalOffers: checked })}
              />
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <h3 className="text-gray-800 mb-4">Preferences</h3>
          <div className="space-y-4">
            <button 
              onClick={() => setShowLanguageDialog(true)}
              className="w-full flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <Globe size={20} className="text-gray-600" />
                <div className="text-left">
                  <p className="text-gray-800">Language</p>
                  <p className="text-gray-500 text-sm">{preferences.language}</p>
                </div>
              </div>
              <ChevronRight className="text-gray-400" size={20} />
            </button>
          </div>
        </div>

        {/* Security */}
        <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <h3 className="text-gray-800 mb-4">Security</h3>
          <div className="space-y-4">
            <button 
              onClick={() => setShowPasswordDialog(true)}
              className="w-full flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <Lock size={20} className="text-gray-600" />
                <div className="text-left">
                  <p className="text-gray-800">Change Password</p>
                  <p className="text-gray-500 text-sm">Update your password</p>
                </div>
              </div>
              <ChevronRight className="text-gray-400" size={20} />
            </button>
          </div>
        </div>

        {/* Support */}
        <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <h3 className="text-gray-800 mb-4">Support</h3>
          <div className="space-y-4">
            <button className="w-full flex items-center justify-between">
              <div className="flex items-center gap-3">
                <HelpCircle size={20} className="text-gray-600" />
                <div className="text-left">
                  <p className="text-gray-800">Help Center</p>
                  <p className="text-gray-500 text-sm">FAQs and support</p>
                </div>
              </div>
              <ChevronRight className="text-gray-400" size={20} />
            </button>
            
            <Separator />
            
            <button className="w-full flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Info size={20} className="text-gray-600" />
                <div className="text-left">
                  <p className="text-gray-800">About</p>
                  <p className="text-gray-500 text-sm">Version 1.0.0</p>
                </div>
              </div>
              <ChevronRight className="text-gray-400" size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Change Password Dialog */}
      <Dialog open={showPasswordDialog} onOpenChange={setShowPasswordDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Change Password</DialogTitle>
            <DialogDescription>
              Enter your current password and choose a new one.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm text-gray-600 mb-2 block">Current Password</label>
              <Input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
              />
            </div>
            <div>
              <label className="text-sm text-gray-600 mb-2 block">New Password</label>
              <Input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
              />
            </div>
            <div>
              <label className="text-sm text-gray-600 mb-2 block">Confirm New Password</label>
              <Input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
              />
            </div>
          </div>
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                setShowPasswordDialog(false);
                setCurrentPassword('');
                setNewPassword('');
                setConfirmPassword('');
              }}
            >
              Cancel
            </Button>
            <Button 
              onClick={handlePasswordChange}
              className="bg-red-600 hover:bg-red-700"
            >
              Change Password
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Language Selection Dialog */}
      <Dialog open={showLanguageDialog} onOpenChange={setShowLanguageDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Select Language</DialogTitle>
            <DialogDescription>
              Choose your preferred language.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Select value={preferences.language} onValueChange={handleLanguageChange}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="English">English</SelectItem>
                <SelectItem value="Spanish">Español</SelectItem>
                <SelectItem value="French">Français</SelectItem>
                <SelectItem value="German">Deutsch</SelectItem>
                <SelectItem value="Italian">Italiano</SelectItem>
                <SelectItem value="Portuguese">Português</SelectItem>
                <SelectItem value="Chinese">中文</SelectItem>
                <SelectItem value="Japanese">日本語</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setShowLanguageDialog(false)}
            >
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
