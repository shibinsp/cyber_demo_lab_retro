import React, { useEffect, useState } from 'react';
import { Flame, Target, Zap, Clock, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { DataService } from '../services/dataService';
import { Room } from '../types';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [recentRooms, setRecentRooms] = useState<Room[]>([]);

  useEffect(() => {
    DataService.getRooms().then(rooms => setRecentRooms(rooms.slice(0, 3)));
  }, []);

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-xl border border-retro-green bg-gradient-to-r from-retro-card to-retro-bg p-8 box-glow">
        <div className="absolute top-0 right-0 p-4 opacity-20">
            <Zap size={100} className="text-retro-green" />
        </div>
        <h2 className="text-3xl font-pixel text-white mb-2">Welcome back, {user?.username || 'User'}</h2>
        <p className="text-retro-green font-mono max-w-lg">
          Rank: {user?.rank} | Level: {user?.level}
        </p>
        <div className="mt-6 flex gap-4">
          <Link to="/learn" className="bg-retro-green text-black font-bold px-6 py-2 rounded hover:bg-white transition-colors uppercase text-sm tracking-wider inline-block">
            Resume Hacking
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard 
            icon={<Flame className="text-orange-500" />} 
            label="Day Streak" 
            value="12" 
            subtext="Keep it up!"
        />
        <StatCard 
            icon={<Target className="text-retro-pink" />} 
            label="Rooms Completed" 
            value="45" 
            subtext="Top 10%"
        />
        <StatCard 
            icon={<Zap className="text-retro-yellow" />} 
            label="Exp Points" 
            value={user?.exp.toLocaleString() || "0"} 
            subtext="Next Lvl: 99%"
        />
        <StatCard 
            icon={<Clock className="text-retro-blue" />} 
            label="Hours Hacking" 
            value="128h" 
            subtext="Past 30 days"
        />
      </div>

      {/* Continue Learning */}
      <div>
        <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="w-2 h-6 bg-retro-green block"></span>
                Recent Activity
            </h3>
            <Link to="/learn" className="text-sm text-retro-green hover:underline flex items-center">
                View All <ChevronRight size={16} />
            </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentRooms.map(room => (
              <RoomCard 
                key={room.id}
                room={room}
              />
            ))}
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ icon: React.ReactNode, label: string, value: string, subtext: string }> = ({ icon, label, value, subtext }) => (
    <div className="bg-retro-card p-4 rounded-lg border border-retro-gray hover:border-retro-green transition-colors group">
        <div className="flex items-start justify-between">
            <div>
                <p className="text-gray-500 text-xs uppercase font-bold">{label}</p>
                <p className="text-2xl font-bold text-white mt-1 group-hover:text-retro-green transition-colors">{value}</p>
            </div>
            <div className="p-2 bg-retro-bg rounded-full border border-retro-gray group-hover:border-retro-green">
                {icon}
            </div>
        </div>
        <p className="text-xs text-gray-600 mt-2">{subtext}</p>
    </div>
);

const RoomCard: React.FC<{ room: Room }> = ({ room }) => {
    let diffColor = 'text-green-500';
    if (room.difficulty === 'Medium') diffColor = 'text-yellow-500';
    if (room.difficulty === 'Hard') diffColor = 'text-red-500';

    return (
        <Link to={`/room/${room.id}`} className="block bg-retro-card rounded-lg overflow-hidden border border-retro-gray hover:border-retro-green hover:shadow-[0_0_15px_rgba(0,255,65,0.2)] transition-all group">
            <div className="h-32 w-full relative">
                <img src={room.imageUrl || 'https://via.placeholder.com/400x200'} alt={room.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="absolute top-2 right-2 bg-black/80 px-2 py-1 rounded text-xs border border-white/20 uppercase">
                    {room.tags[0] || 'General'}
                </div>
            </div>
            <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-white line-clamp-1 group-hover:text-retro-green">{room.title}</h4>
                </div>
                <div className="flex items-center gap-3 text-xs mb-4">
                    <span className={`${diffColor} font-bold`}>{room.difficulty}</span>
                    <span className="text-gray-500">•</span>
                    <span className="text-gray-400">{room.userCount} Users</span>
                </div>
                
                <div className="flex items-center gap-2 text-xs text-gray-500">
                    <div className="flex-1 bg-gray-800 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-retro-green h-full" style={{ width: `${room.progress}%` }}></div>
                    </div>
                    <span>{room.progress}%</span>
                </div>
            </div>
        </Link>
    );
};

export default Dashboard;
