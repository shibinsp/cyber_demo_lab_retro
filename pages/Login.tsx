import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Terminal, Lock, Shield, ChevronRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Role } from '../types';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate Network Request
    setTimeout(() => {
      let role: Role = 'student';
      if (username.toLowerCase() === 'admin' && password === 'admin') {
        role = 'admin';
      } else if (username.toLowerCase() === 'student' && password === 'student') {
        role = 'student';
      } else {
        alert('Invalid Credentials. Try (admin/admin) or (student/student)');
        setIsLoading(false);
        return;
      }

      login(username, role);
      navigate(role === 'admin' ? '/admin' : '/');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-retro-bg flex items-center justify-center p-4 relative overflow-hidden font-mono">
       {/* Background Effects */}
       <div className="absolute inset-0 bg-[url('https://media.giphy.com/media/U3qYN8S0j3bpK/giphy.gif')] opacity-5 pointer-events-none bg-cover"></div>
       <div className="absolute inset-0 bg-gradient-to-t from-retro-bg via-transparent to-retro-bg pointer-events-none"></div>

      <div className="max-w-md w-full bg-retro-card border-2 border-retro-green p-8 rounded-lg shadow-[0_0_50px_rgba(0,255,65,0.1)] relative z-10">
        <div className="text-center mb-8">
          <Terminal size={48} className="text-retro-green mx-auto mb-4 animate-pulse" />
          <h1 className="text-4xl font-pixel text-white mb-2 text-glow">HACKSIM</h1>
          <p className="text-retro-green text-sm tracking-widest uppercase">Secure Login Gateway v2.0</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-retro-green text-xs uppercase font-bold mb-2">Identify User</label>
            <div className="relative">
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-black border border-retro-gray text-white p-3 pl-10 rounded focus:border-retro-green outline-none transition-colors font-mono"
                placeholder="USERNAME"
              />
              <Shield size={16} className="absolute left-3 top-3.5 text-gray-500" />
            </div>
          </div>

          <div>
            <label className="block text-retro-green text-xs uppercase font-bold mb-2">Access Key</label>
            <div className="relative">
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-black border border-retro-gray text-white p-3 pl-10 rounded focus:border-retro-green outline-none transition-colors font-mono"
                placeholder="PASSWORD"
              />
              <Lock size={16} className="absolute left-3 top-3.5 text-gray-500" />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-retro-green text-black font-bold py-3 rounded hover:bg-white hover:shadow-[0_0_20px_rgba(0,255,65,0.5)] transition-all uppercase tracking-wider flex items-center justify-center gap-2 group"
          >
            {isLoading ? 'Authenticating...' : (
              <>
                Initiate Session <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-retro-gray pt-4">
          <p className="text-xs text-gray-600 mb-2">DEFAULT CREDENTIALS</p>
          <div className="flex justify-center gap-4 text-xs font-mono">
            <span className="text-retro-blue">User: student / student</span>
            <span className="text-red-500">Root: admin / admin</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;