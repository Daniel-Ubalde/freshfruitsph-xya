import { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';

interface LoginScreenProps {
  onLogin: (email: string, password: string) => void;
  onBack: () => void;
  onRegister: () => void;
}

export function LoginScreen({ onLogin, onBack, onRegister }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      onLogin(email, password);
    } else {
      alert('Please enter both email and password');
    }
  };

  return (
    <div className="h-full flex flex-col bg-white">
      <div className="bg-red-600 p-4 sm:p-6 rounded-b-3xl shadow-lg">
        <button onClick={onBack} className="text-white mb-6">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-white mb-1">Welcome Back</h2>
        <p className="text-white/80 text-sm">Log in to your account</p>
      </div>

      <div className="flex-1 p-4 sm:p-6 flex flex-col">
        <div className="text-center mb-8 mt-4">
          <h1 className="text-red-600 text-5xl mb-2">Freshly</h1>
          <p className="text-gray-500">Your fresh fruit at doorstep</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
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
              placeholder="Enter your password"
            />
          </div>

          <Button 
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white rounded-full py-6 mt-6"
          >
            Log In
          </Button>

          <div className="text-center py-3">
            <span className="text-gray-400">or</span>
          </div>

          <Button 
            type="button"
            onClick={onRegister}
            variant="outline"
            className="w-full border-2 border-red-600 text-red-600 hover:bg-red-50 rounded-full py-6"
          >
            Create Account
          </Button>
        </form>
      </div>
    </div>
  );
}
