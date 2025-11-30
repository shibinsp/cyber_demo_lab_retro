import React, { useEffect, useState } from 'react';
import { Search, Monitor, Globe, Shield, Terminal, Database, Code, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DataService } from '../services/dataService';
import { Room } from '../types';

const paths = [
    { title: "Pre Security", icon: <Shield />, desc: "Learn the pre-requisites for cyber security.", color: "text-green-400" },
    { title: "Web Fundamentals", icon: <Globe />, desc: "Understand how the web works and how to exploit it.", color: "text-blue-400" },
    { title: "Jr Penetration Tester", icon: <Terminal />, desc: "Learn the necessary skills to start your career.", color: "text-red-400" },
];

const Learn: React.FC = () => {
    const [rooms, setRooms] = useState<Room[]>([]);

    useEffect(() => {
        DataService.getRooms().then(setRooms);
    }, []);

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-end gap-4 border-b border-retro-gray pb-6">
                <div>
                    <h2 className="text-3xl font-pixel text-white mb-2">Learning Paths</h2>
                    <p className="text-gray-400 font-mono">Structured learning roadmaps to guide your career.</p>
                </div>
                <div className="relative w-full md:w-64">
                    <input 
                        type="text" 
                        placeholder="Search modules..." 
                        className="w-full bg-retro-bg border border-retro-gray rounded px-4 py-2 pl-10 text-sm focus:border-retro-green outline-none text-white font-mono"
                    />
                    <Search className="absolute left-3 top-2.5 text-gray-500" size={16} />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {paths.map((path, idx) => (
                    <div key={idx} className="bg-retro-card border border-retro-gray hover:border-retro-green p-6 rounded-xl transition-all group hover:-translate-y-1 hover:shadow-[0_4px_20px_rgba(0,0,0,0.5)] cursor-pointer relative overflow-hidden">
                        <div className={`w-12 h-12 rounded-lg bg-gray-900 flex items-center justify-center mb-4 border border-gray-800 group-hover:border-white/20 ${path.color}`}>
                            {path.icon}
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-retro-green transition-colors">{path.title}</h3>
                        <p className="text-sm text-gray-500 leading-relaxed mb-6">{path.desc}</p>
                    </div>
                ))}
            </div>

            <div className="mt-12">
                <h3 className="text-2xl font-pixel text-white mb-6 flex items-center gap-3">
                    <Cpu className="text-retro-pink" /> 
                    Practice Rooms
                </h3>
                <div className="bg-retro-card border border-retro-gray rounded-xl overflow-hidden">
                    <table className="w-full text-left text-sm text-gray-400">
                        <thead className="bg-black/40 uppercase text-xs font-bold text-gray-500 border-b border-retro-gray">
                            <tr>
                                <th className="p-4">Room Name</th>
                                <th className="p-4">Difficulty</th>
                                <th className="p-4 hidden md:table-cell">Tags</th>
                                <th className="p-4 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-retro-gray/50">
                            {rooms.map((room) => (
                                <tr key={room.id} className="hover:bg-white/5 transition-colors">
                                    <td className="p-4 font-bold text-white">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 bg-gray-800 rounded flex items-center justify-center text-xs border border-gray-700">
                                                <Terminal size={14} className="text-retro-green" />
                                            </div>
                                            {room.title}
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded text-xs font-bold ${
                                            room.difficulty === 'Easy' ? 'text-green-500 bg-green-500/10' : 
                                            room.difficulty === 'Medium' ? 'text-yellow-500 bg-yellow-500/10' : 
                                            'text-red-500 bg-red-500/10'}`}>
                                            {room.difficulty}
                                        </span>
                                    </td>
                                    <td className="p-4 hidden md:table-cell">
                                        {room.tags.slice(0, 3).map(tag => (
                                            <span key={tag} className="text-xs bg-gray-800 px-2 py-1 rounded border border-gray-700 mr-2">{tag}</span>
                                        ))}
                                    </td>
                                    <td className="p-4 text-right">
                                        <Link to={`/room/${room.id}`} className="text-retro-blue hover:text-white hover:underline">
                                            Start >
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Learn;
