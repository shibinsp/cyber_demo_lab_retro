import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Save, ArrowLeft, Plus, Trash2, GripVertical, HelpCircle } from 'lucide-react';
import { DataService } from '../../services/dataService';
import { Room, Task, Question, Difficulty } from '../../types';

const RoomEditor: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [room, setRoom] = useState<Room | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRoom();
  }, [id]);

  const loadRoom = async () => {
    if (id && id !== 'new') {
      const data = await DataService.getRoomById(id);
      if (data) setRoom(data);
    } else {
      setRoom(DataService.createRoom());
    }
    setLoading(false);
  };

  const handleSave = async () => {
    if (!room) return;
    await DataService.saveRoom(room);
    navigate('/admin/rooms');
  };

  const updateRoom = (field: keyof Room, value: any) => {
    if (room) setRoom({ ...room, [field]: value });
  };

  const addTask = () => {
    if (!room) return;
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: 'New Task',
      description: 'Task description here...',
      questions: []
    };
    setRoom({ ...room, tasks: [...room.tasks, newTask] });
  };

  const deleteTask = (taskId: string) => {
    if (!room) return;
    setRoom({ ...room, tasks: room.tasks.filter(t => t.id !== taskId) });
  };

  const updateTask = (taskId: string, field: keyof Task, value: any) => {
    if (!room) return;
    setRoom({
      ...room,
      tasks: room.tasks.map(t => t.id === taskId ? { ...t, [field]: value } : t)
    });
  };

  const addQuestion = (taskId: string) => {
    if (!room) return;
    const newQ: Question = {
      id: crypto.randomUUID(),
      text: 'New Question',
      answer: '',
      isCorrect: false
    };
    const updatedTasks = room.tasks.map(t => {
      if (t.id === taskId) {
        return { ...t, questions: [...t.questions, newQ] };
      }
      return t;
    });
    setRoom({ ...room, tasks: updatedTasks });
  };

  const updateQuestion = (taskId: string, qId: string, field: keyof Question, value: any) => {
    if (!room) return;
    const updatedTasks = room.tasks.map(t => {
      if (t.id === taskId) {
        return {
          ...t,
          questions: t.questions.map(q => q.id === qId ? { ...q, [field]: value } : q)
        };
      }
      return t;
    });
    setRoom({ ...room, tasks: updatedTasks });
  };

  const deleteQuestion = (taskId: string, qId: string) => {
    if (!room) return;
    const updatedTasks = room.tasks.map(t => {
      if (t.id === taskId) {
        return { ...t, questions: t.questions.filter(q => q.id !== qId) };
      }
      return t;
    });
    setRoom({ ...room, tasks: updatedTasks });
  }

  if (loading || !room) return <div>Loading Editor...</div>;

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex justify-between items-center bg-retro-card p-4 rounded-lg border border-retro-gray sticky top-20 z-10 shadow-lg">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/admin/rooms')} className="p-2 hover:bg-white/10 rounded">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="font-bold text-white text-lg">Lab Editor</h1>
            <p className="text-xs text-gray-500 font-mono">{room.id}</p>
          </div>
        </div>
        <button 
          onClick={handleSave}
          className="bg-retro-green text-black px-6 py-2 rounded font-bold hover:bg-white transition-colors flex items-center gap-2"
        >
          <Save size={18} /> SAVE CHANGES
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Settings */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-retro-card border border-retro-gray p-6 rounded-lg space-y-4">
            <h3 className="font-bold text-retro-green uppercase text-sm border-b border-gray-800 pb-2">General Info</h3>
            
            <div>
              <label className="block text-xs text-gray-500 mb-1">Room Title</label>
              <input 
                value={room.title}
                onChange={e => updateRoom('title', e.target.value)}
                className="w-full bg-black border border-gray-700 p-2 rounded text-white focus:border-retro-green outline-none"
              />
            </div>
            
            <div>
              <label className="block text-xs text-gray-500 mb-1">Description</label>
              <textarea 
                value={room.description}
                onChange={e => updateRoom('description', e.target.value)}
                className="w-full bg-black border border-gray-700 p-2 rounded text-white focus:border-retro-green outline-none h-32"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-500 mb-1">Difficulty</label>
              <select 
                value={room.difficulty}
                onChange={e => updateRoom('difficulty', e.target.value)}
                className="w-full bg-black border border-gray-700 p-2 rounded text-white focus:border-retro-green outline-none"
              >
                {Object.values(Difficulty).map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Tasks Editor */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center">
             <h3 className="text-xl font-bold text-white">Tasks Configuration</h3>
             <button onClick={addTask} className="text-sm text-retro-green border border-retro-green px-3 py-1 rounded hover:bg-retro-green hover:text-black transition-colors flex items-center gap-2">
               <Plus size={14} /> Add Task
             </button>
          </div>

          <div className="space-y-4">
            {room.tasks.map((task, idx) => (
              <div key={task.id} className="bg-retro-card border border-retro-gray rounded-lg overflow-hidden group">
                {/* Task Header */}
                <div className="bg-black/30 p-4 flex items-center gap-4 border-b border-gray-800">
                  <div className="bg-gray-800 w-6 h-6 rounded flex items-center justify-center text-xs text-gray-400">
                    {idx + 1}
                  </div>
                  <input 
                    value={task.title}
                    onChange={e => updateTask(task.id, 'title', e.target.value)}
                    className="flex-1 bg-transparent border-none text-white font-bold outline-none placeholder-gray-600"
                    placeholder="Task Title"
                  />
                  <button onClick={() => deleteTask(task.id)} className="text-gray-600 hover:text-red-500">
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="p-4 space-y-4">
                  <textarea 
                    value={task.description}
                    onChange={e => updateTask(task.id, 'description', e.target.value)}
                    className="w-full bg-black/20 border border-gray-800 p-3 rounded text-gray-300 text-sm focus:border-gray-600 outline-none h-24 font-mono"
                    placeholder="Markdown supported description..."
                  />

                  {/* Questions */}
                  <div className="bg-black/20 rounded p-4 border border-gray-800">
                    <div className="flex justify-between items-center mb-4">
                       <span className="text-xs font-bold text-gray-500 uppercase">Questions</span>
                       <button onClick={() => addQuestion(task.id)} className="text-xs text-blue-400 hover:text-white flex items-center gap-1">
                         <Plus size={12} /> Add Question
                       </button>
                    </div>

                    <div className="space-y-3">
                      {task.questions.map(q => (
                        <div key={q.id} className="flex gap-3 items-start p-2 bg-retro-bg border border-gray-800 rounded">
                           <HelpCircle size={16} className="text-gray-600 mt-2 shrink-0" />
                           <div className="flex-1 space-y-2">
                             <input 
                                value={q.text}
                                onChange={e => updateQuestion(task.id, q.id, 'text', e.target.value)}
                                className="w-full bg-transparent border-b border-gray-800 focus:border-blue-500 outline-none text-sm text-white py-1"
                                placeholder="Question Text"
                             />
                             <input 
                                value={q.answer}
                                onChange={e => updateQuestion(task.id, q.id, 'answer', e.target.value)}
                                className="w-full bg-transparent border-b border-gray-800 focus:border-green-500 outline-none text-xs text-green-400 py-1 font-mono"
                                placeholder="Answer (e.g., thm{flag})"
                             />
                           </div>
                           <button onClick={() => deleteQuestion(task.id, q.id)} className="text-gray-600 hover:text-red-500 mt-2">
                             <Trash2 size={14} />
                           </button>
                        </div>
                      ))}
                      {task.questions.length === 0 && <p className="text-center text-xs text-gray-700 italic py-2">No questions added yet.</p>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomEditor;
