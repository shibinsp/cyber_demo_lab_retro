import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, Role } from '../types';

interface AuthContextType {
  user: User | null;
  login: (username: string, role: Role) => void;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Check localStorage for persisted session
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('hacksim_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (username: string, role: Role) => {
    const newUser: User = {
      id: 'u1',
      username,
      role,
      rank: role === 'admin' ? 'Root Administrator' : 'Script Kiddie',
      level: role === 'admin' ? 99 : 1,
      exp: role === 'admin' ? 999999 : 0
    };
    setUser(newUser);
    localStorage.setItem('hacksim_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('hacksim_user');
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      logout, 
      isAuthenticated: !!user,
      isAdmin: user?.role === 'admin'
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
