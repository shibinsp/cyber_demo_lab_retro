import React from 'react';
import { Users, Server, AlertTriangle, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminDashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="border-b border-red-900/30 pb-4">
        <h2 className="text-3xl font-pixel text-red-500 text-glow">SYSTEM OVERVIEW</h2>
        <p className="text-gray-500 font-mono">Root access granted. Monitoring active nodes.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard icon={<Users />} label="Active Users" value="1,204" color="text-retro-blue" />
        <StatCard icon={<Server />} label="Deployed Labs" value="42" color="text-retro-green" />
        <StatCard icon={<AlertTriangle />} label="Flagged IPs" value="3" color="text-retro-yellow" />
        <StatCard icon={<Activity />} label="System Load" value="12%" color="text-red-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-retro-card border border-retro-gray p-6 rounded-lg">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            Recent Deployments
          </h3>
          <div className="space-y-4">
            <LogItem action="Created Room" target="Adv. Buffer Overflow" user="Admin" time="2m ago" />
            <LogItem action="Updated Task" target="Web Fundamentals" user="Admin" time="15m ago" />
            <LogItem action="User Ban" target="User_992" user="System" time="1h ago" />
          </div>
          <Link to="/admin/rooms" className="block mt-4 text-center text-sm text-gray-500 hover:text-white border border-gray-800 hover:border-gray-600 rounded p-2 transition-colors">
            View All Logs
          </Link>
        </div>

        <div className="bg-retro-card border border-retro-gray p-6 rounded-lg">
          <h3 className="text-xl font-bold text-white mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            <Link to="/admin/rooms/new" className="p-4 border border-retro-green/30 hover:bg-retro-green/10 hover:border-retro-green rounded flex flex-col items-center justify-center gap-2 transition-all group">
              <Server className="text-retro-green group-hover:scale-110 transition-transform" />
              <span className="text-sm font-bold text-retro-green">Deploy New Lab</span>
            </Link>
            <button className="p-4 border border-retro-blue/30 hover:bg-retro-blue/10 hover:border-retro-blue rounded flex flex-col items-center justify-center gap-2 transition-all group">
              <Users className="text-retro-blue group-hover:scale-110 transition-transform" />
              <span className="text-sm font-bold text-retro-blue">Manage Users</span>
            </button>
            <button className="p-4 border border-retro-yellow/30 hover:bg-retro-yellow/10 hover:border-retro-yellow rounded flex flex-col items-center justify-center gap-2 transition-all group">
              <AlertTriangle className="text-retro-yellow group-hover:scale-110 transition-transform" />
              <span className="text-sm font-bold text-retro-yellow">Broadcast Alert</span>
            </button>
            <button className="p-4 border border-red-500/30 hover:bg-red-500/10 hover:border-red-500 rounded flex flex-col items-center justify-center gap-2 transition-all group">
              <Activity className="text-red-500 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-bold text-red-500">System Reboot</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ icon: React.ReactNode, label: string, value: string, color: string }> = ({ icon, label, value, color }) => (
  <div className="bg-retro-card p-4 rounded border border-retro-gray flex items-center justify-between hover:border-white/20 transition-colors">
    <div>
      <p className="text-gray-500 text-xs uppercase tracking-wider">{label}</p>
      <p className={`text-2xl font-bold mt-1 ${color}`}>{value}</p>
    </div>
    <div className={`p-3 bg-black/30 rounded ${color}`}>
      {icon}
    </div>
  </div>
);

const LogItem: React.FC<{ action: string, target: string, user: string, time: string }> = ({ action, target, user, time }) => (
  <div className="flex items-center justify-between text-sm border-b border-gray-800 pb-2 last:border-0">
    <div>
      <span className="text-red-400 font-bold">[{action}]</span>
      <span className="text-gray-400 ml-2">{target}</span>
    </div>
    <div className="text-right text-xs">
      <div className="text-gray-500">{user}</div>
      <div className="text-gray-700">{time}</div>
    </div>
  </div>
);

export default AdminDashboard;
