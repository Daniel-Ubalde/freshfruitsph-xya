import { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';

interface RegisterScreenProps {
  onRegister: (email: string, password: string, name: string, accountType: 'customer' | 'work', verificationCode?: string) => boolean;
  onBack: () => void;
}

export function RegisterScreen({ onRegister, onBack }: RegisterScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [accountType, setAccountType] = useState<'customer' | 'work'>('customer');
  const [verificationCode, setVerificationCode] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || !name) {
      alert('Please fill in all fields');
      return;
    }
    
    if (accountType === 'work' && !verificationCode) {
      alert('Please enter the verification code for work account');
      return;
    }

    const success = onRegister(email, password, name, accountType, verificationCode);
    if (!success && accountType === 'work') {
      setVerificationCode('');
    }
  };

  return (
    <div className="h-full flex flex-col bg-white">
      <div className="bg-red-600 p-4 sm:p-6 rounded-b-3xl shadow-lg">
        <button onClick={onBack} className="text-white mb-6">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-white mb-1">Create Account</h2>
        <p className="text-white/80 text-sm">Join Freshly today</p>
      </div>

      <div className="flex-1 p-4 sm:p-6 overflow-y-auto">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="bg-gray-50 rounded-2xl p-4">
            <label className="text-gray-600 text-xs mb-2 block">Full Name</label>
            <Input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border-0 bg-transparent p-0 h-auto focus-visible:ring-0"
              placeholder="Enter your name"
            />
          </div>

          <div className="bg-gray-50 rounded-2xl p-4">
            <label className="text-gray-600 text-xs mb-2 block">Email</label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border-0 bg-transparent p-0 h-auto focus-visible:ring-0"
              placeholder="Enter your email"
            />
          </div>

          <div className="bg-gray-50 rounded-2xl p-4">
            <label className="text-gray-600 text-xs mb-2 block">Password</label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border-0 bg-transparent p-0 h-auto focus-visible:ring-0"
              placeholder="Create a password"
            />
          </div>

          <div className="bg-gray-50 rounded-2xl p-4">
            <label className="text-gray-600 text-xs mb-3 block">Account Type</label>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setAccountType('customer')}
                className={`w-full flex items-center justify-between p-3 rounded-xl transition-colors ${
                  accountType === 'customer'
                    ? 'bg-red-50 border-2 border-red-600'
                    : 'bg-white border-2 border-gray-200'
                }`}
              >
                <span className="text-gray-800">Customer Account</span>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  accountType === 'customer' 
                    ? 'border-red-600 bg-red-600' 
                    : 'border-gray-300'
                }`}>
                  {accountType === 'customer' && (
                    <div className="w-2 h-2 rounded-full bg-white" />
                  )}
                </div>
              </button>

              <button
                type="button"
                onClick={() => setAccountType('work')}
                className={`w-full flex items-center justify-between p-3 rounded-xl transition-colors ${
                  accountType === 'work'
                    ? 'bg-red-50 border-2 border-red-600'
                    : 'bg-white border-2 border-gray-200'
                }`}
              >
                <span className="text-gray-800">Work Account (Manage Products)</span>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  accountType === 'work' 
                    ? 'border-red-600 bg-red-600' 
                    : 'border-gray-300'
                }`}>
                  {accountType === 'work' && (
                    <div className="w-2 h-2 rounded-full bg-white" />
                  )}
                </div>
              </button>
            </div>
          </div>

          {accountType === 'work' && (
            <div className="bg-blue-50 rounded-2xl p-4 border-2 border-blue-200">
              <label className="text-blue-800 text-sm mb-2 block">🔐 Verification Code Required</label>
              <Input
                type="password"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                className="border-blue-200 bg-white"
                placeholder="Enter verification code"
              />
              <p className="text-blue-600 text-xs mt-2">
                Contact admin for the daily verification code
              </p>
            </div>
          )}

          <Button 
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white rounded-full py-6 mt-6"
          >
            Create Account
          </Button>

          <div className="text-center pt-2">
            <button 
              type="button"
              onClick={onBack}
              className="text-gray-600 text-sm"
            >
              Already have an account? <span className="text-red-600">Log In</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
