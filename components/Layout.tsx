import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Trophy, Settings, LogOut, Terminal as TerminalIcon, ShieldAlert, Layers, Users, Database } from 'lucide-react';
import Terminal from './Terminal';
import { useAuth } from '../contexts/AuthContext';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Admin Theme Colors
  const accentColor = isAdmin ? 'text-red-500' : 'text-retro-green';
  const borderColor = isAdmin ? 'border-red-500' : 'border-retro-green';
  const glowColor = isAdmin ? 'box-glow-pink' : 'box-glow';

  return (
    <div className="min-h-screen flex bg-retro-bg font-mono text-gray-300">
      {/* Sidebar */}
      <aside className={`w-64 bg-retro-card border-r border-retro-gray hidden md:flex flex-col fixed h-full z-10 transition-colors`}>
        <div className="p-6 border-b border-retro-gray">
          <h1 className={`text-2xl font-pixel ${accentColor} text-glow tracking-widest flex items-center gap-2`}>
            {isAdmin ? <ShieldAlert className="animate-pulse" /> : <TerminalIcon className="animate-pulse" />}
            {isAdmin ? 'ROOT_SYS' : 'HACKSIM'}
          </h1>
          <p className="text-xs text-retro-pink mt-1 uppercase tracking-wider">
            [{isAdmin ? 'ADMINISTRATOR' : 'RETRO_EDITION'}]
          </p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {isAdmin ? (
            <>
              <p className="text-xs text-red-900 px-4 mb-2 uppercase font-bold tracking-widest">Administration</p>
              <NavItem to="/admin" icon={<LayoutDashboard size={20} />} label="Overview" admin />
              <NavItem to="/admin/rooms" icon={<Layers size={20} />} label="Manage Rooms" admin />
              <NavItem to="/admin/users" icon={<Users size={20} />} label="User Database" admin />
              
              <p className="text-xs text-gray-600 px-4 mt-6 mb-2 uppercase">Public View</p>
              <NavItem to="/" icon={<GlobeIcon />} label="Student View" />
            </>
          ) : (
            <>
              <NavItem to="/" icon={<LayoutDashboard size={20} />} label="Dashboard" />
              <NavItem to="/learn" icon={<BookOpen size={20} />} label="Learn" />
              <NavItem to="/compete" icon={<Trophy size={20} />} label="Compete" />
            </>
          )}

          <div className="pt-4 border-t border-retro-gray mt-4">
            <p className="text-xs text-gray-600 px-4 mb-2 uppercase">System</p>
            <NavItem to="/settings" icon={<Settings size={20} />} label="Config" admin={isAdmin} />
          </div>
        </nav>

        <div className="p-4 border-t border-retro-gray">
          <div className={`flex items-center gap-3 p-2 rounded-lg bg-retro-bg border border-retro-gray hover:${borderColor} transition-colors cursor-pointer group`} onClick={handleLogout}>
            <div className={`w-8 h-8 rounded-full ${isAdmin ? 'bg-red-500' : 'bg-retro-green'} flex items-center justify-center text-black font-bold`}>
              {user?.username.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className={`text-sm font-bold text-white truncate group-hover:${accentColor}`}>{user?.username}</p>
              <p className="text-xs text-gray-500 truncate">{user?.rank}</p>
            </div>
            <LogOut size={16} className="text-gray-500 group-hover:text-red-500" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-4 md:p-8 pt-16 md:pt-8 relative z-0">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>

      {/* AI Assistant - Only show for students or if admin wants it */}
      {!isAdmin && <Terminal />}
    </div>
  );
};

const GlobeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
);

const NavItem: React.FC<{ to: string; icon: React.ReactNode; label: string; admin?: boolean }> = ({ to, icon, label, admin }) => {
  const activeClass = admin 
    ? 'bg-red-500/10 text-red-500 border-red-500 shadow-[0_0_10px_rgba(255,0,0,0.2)]' 
    : 'bg-retro-green/10 text-retro-green border-retro-green shadow-[0_0_10px_rgba(0,255,65,0.1)]';

  return (
    <NavLink
      to={to}
      end={to === '/' || to === '/admin'}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded border transition-all duration-200 ${
          isActive
            ? activeClass
            : 'border-transparent hover:bg-white/5 hover:text-white hover:border-gray-700'
        }`
      }
    >
      {icon}
      <span className="font-bold tracking-wide">{label}</span>
    </NavLink>
  );
};

export default Layout;
