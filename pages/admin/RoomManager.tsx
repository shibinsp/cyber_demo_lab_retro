import React, { useEffect, useState } from 'react';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DataService } from '../../services/dataService';
import { Room } from '../../types';

const RoomManager: React.FC = () => {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRooms();
  }, []);

  const loadRooms = async () => {
    setLoading(true);
    const data = await DataService.getRooms();
    setRooms(data);
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this lab environment? This action cannot be undone.')) {
      await DataService.deleteRoom(id);
      loadRooms();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end border-b border-gray-800 pb-6">
        <div>
          <h2 className="text-2xl font-pixel text-white mb-1">Manage Rooms</h2>
          <p className="text-gray-500 text-sm">Create, edit, and deploy virtual lab environments.</p>
        </div>
        <Link to="/admin/rooms/new" className="bg-red-600 text-white px-4 py-2 rounded font-bold hover:bg-red-500 transition-colors flex items-center gap-2 text-sm uppercase tracking-wider">
          <Plus size={16} /> Create Lab
        </Link>
      </div>

      <div className="bg-retro-card border border-retro-gray rounded-lg overflow-hidden">
        <div className="p-4 border-b border-retro-gray flex items-center gap-4">
          <Search className="text-gray-500" size={18} />
          <input 
            type="text" 
            placeholder="Search labs by name or ID..." 
            className="bg-transparent border-none outline-none text-white text-sm w-full font-mono"
          />
        </div>
        
        {loading ? (
          <div className="p-8 text-center text-gray-500 animate-pulse">Scanning database...</div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-black/40 text-gray-500 text-xs uppercase font-bold">
              <tr>
                <th className="p-4">Room Name</th>
                <th className="p-4">Difficulty</th>
                <th className="p-4">Tasks</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {rooms.map(room => (
                <tr key={room.id} className="hover:bg-white/5 transition-colors group">
                  <td className="p-4">
                    <div className="font-bold text-white group-hover:text-red-400 transition-colors">{room.title}</div>
                    <div className="text-xs text-gray-600 font-mono">{room.id}</div>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-xs border ${
                      room.difficulty === 'Easy' ? 'border-green-900 text-green-500' : 
                      room.difficulty === 'Medium' ? 'border-yellow-900 text-yellow-500' : 
                      'border-red-900 text-red-500'
                    }`}>
                      {room.difficulty}
                    </span>
                  </td>
                  <td className="p-4 text-gray-400">{room.tasks.length} Modules</td>
                  <td className="p-4">
                    <span className="flex items-center gap-2 text-green-500 text-xs">
                      <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                      Active
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Link to={`/admin/rooms/edit/${room.id}`} className="p-2 text-blue-400 hover:bg-blue-400/10 rounded">
                        <Edit size={16} />
                      </Link>
                      <button onClick={() => handleDelete(room.id)} className="p-2 text-red-500 hover:bg-red-500/10 rounded">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default RoomManager;
