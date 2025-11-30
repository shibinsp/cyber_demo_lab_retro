import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ChevronDown, ChevronUp, Flag, HelpCircle, CheckCircle, Terminal as TerminalIcon, Shield } from 'lucide-react';
import { Room as RoomType, Task, Question } from '../types';
import { generateTaskHint } from '../services/geminiService';
import { DataService } from '../services/dataService';

const Room: React.FC = () => {
  const { id } = useParams();
  const [room, setRoom] = useState<RoomType | null>(null);
  
  useEffect(() => {
    if (id) {
        DataService.getRoomById(id).then(setRoom);
    }
  }, [id]);
  
  // Update title
  useEffect(() => {
    if (room) document.title = `${room.title} | HackSim`;
  }, [room]);

  if (!room) return <div className="text-retro-green animate-pulse p-10 font-mono">Initializing connection to lab environment...</div>;

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start">
      {/* Left Column: Content */}
      <div className="flex-1 w-full space-y-6">
        
        {/* Room Header */}
        <div className="bg-retro-card border border-retro-gray rounded-xl overflow-hidden shadow-lg">
            <div className="h-48 relative">
                <img src={room.imageUrl || 'https://via.placeholder.com/800x300'} alt={room.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-retro-card to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                    <div className="flex gap-2 mb-2">
                         {room.tags.map(tag => (
                             <span key={tag} className="px-2 py-0.5 bg-retro-green/20 text-retro-green text-xs border border-retro-green/30 rounded uppercase tracking-wider">{tag}</span>
                         ))}
                    </div>
                    <h1 className="text-3xl font-pixel text-white text-glow">{room.title}</h1>
                </div>
            </div>
            <div className="p-6 text-gray-400 font-mono text-sm leading-relaxed border-t border-retro-gray">
                {room.description}
            </div>
        </div>

        {/* Tasks */}
        <div className="space-y-4">
            {room.tasks?.length > 0 ? room.tasks.map((task, index) => (
                <TaskCard key={task.id} task={task} index={index + 1} />
            )) : (
                <div className="text-gray-500 italic p-4 border border-dashed border-gray-700 rounded">No modules currently configured for this lab.</div>
            )}
        </div>
      </div>

      {/* Right Column: Info & Actions */}
      <div className="w-full lg:w-80 space-y-6 sticky top-24">
         {/* Room Stats */}
         <div className="bg-retro-card border border-retro-gray rounded-xl p-6">
             <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm flex items-center gap-2">
                 <Shield size={16} className="text-retro-green" /> Room Info
             </h3>
             <div className="space-y-4 text-sm text-gray-400">
                 <div className="flex justify-between">
                     <span>Difficulty</span>
                     <span className={`font-bold ${
                         room.difficulty === 'Easy' ? 'text-green-500' : 
                         room.difficulty === 'Medium' ? 'text-yellow-500' : 'text-red-500'
                     }`}>{room.difficulty}</span>
                 </div>
                 <div className="flex justify-between">
                     <span>Enrolled</span>
                     <span>{room.userCount.toLocaleString()}</span>
                 </div>
             </div>
             
             <div className="mt-6">
                 <button className="w-full bg-retro-green text-black font-bold py-2 rounded hover:bg-white transition-colors border-2 border-transparent hover:border-retro-green uppercase tracking-widest text-sm flex items-center justify-center gap-2">
                     <TerminalIcon size={16} /> Deploy Machine
                 </button>
                 <p className="text-center text-xs text-gray-600 mt-2">Expires in 1h 59m</p>
             </div>
         </div>

         {/* Gamification */}
         <div className="bg-retro-card border border-retro-gray rounded-xl p-6 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-2 opacity-10">
                 <Flag size={64} />
             </div>
             <h3 className="text-white font-bold mb-2">Progress</h3>
             <div className="w-full bg-gray-800 h-4 rounded-full overflow-hidden border border-gray-700">
                 <div className="bg-retro-pink h-full shadow-[0_0_10px_#d600ff]" style={{ width: `${room.progress}%` }}></div>
             </div>
             <p className="text-xs text-center mt-2 text-retro-pink">{room.progress}% HACKED</p>
         </div>
      </div>
    </div>
  );
};

const TaskCard: React.FC<{ task: Task, index: number }> = ({ task, index }) => {
    const [isOpen, setIsOpen] = useState(index === 1); 

    return (
        <div className={`bg-retro-card border transition-all duration-300 rounded-xl overflow-hidden ${isOpen ? 'border-retro-green shadow-[0_0_10px_rgba(0,255,65,0.05)]' : 'border-retro-gray'}`}>
            <div 
                className="p-4 flex items-center justify-between cursor-pointer hover:bg-white/5 transition-colors"
                onClick={() => setIsOpen(!isOpen)}
            >
                <h3 className="font-bold text-white flex items-center gap-3">
                    <span className="bg-retro-gray text-xs px-2 py-1 rounded text-gray-400 font-mono">TASK {index}</span>
                    {task.title}
                </h3>
                {isOpen ? <ChevronUp className="text-gray-500" /> : <ChevronDown className="text-gray-500" />}
            </div>
            
            {isOpen && (
                <div className="p-6 border-t border-retro-gray bg-black/20">
                    <div className="prose prose-invert prose-sm max-w-none font-mono mb-8 text-gray-300 whitespace-pre-line">
                        {task.description}
                    </div>

                    <div className="space-y-6">
                        <h4 className="text-sm font-bold text-retro-green uppercase tracking-wider mb-4 border-b border-retro-gray pb-2">Answer the questions below</h4>
                        {task.questions.map(q => (
                            <QuestionItem key={q.id} question={q} taskDesc={task.description} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

const QuestionItem: React.FC<{ question: Question, taskDesc: string }> = ({ question, taskDesc }) => {
    const [answer, setAnswer] = useState('');
    const [isSolved, setIsSolved] = useState(question.isCorrect || false);
    const [error, setError] = useState(false);
    const [hint, setHint] = useState<string | null>(null);
    const [loadingHint, setLoadingHint] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simple case-insensitive match for demo
        if (answer.toLowerCase().trim() === question.answer.toLowerCase()) {
            setIsSolved(true);
            setError(false);
        } else {
            setError(true);
            setTimeout(() => setError(false), 2000); 
        }
    };

    const getHint = async () => {
        if (hint) return;
        setLoadingHint(true);
        const generatedHint = await generateTaskHint(taskDesc, question.text);
        setHint(generatedHint);
        setLoadingHint(false);
    }

    if (question.answer === 'No Answer Needed') {
        return (
            <div className="flex items-center justify-between p-3 bg-retro-green/5 border border-retro-green/20 rounded">
                <span className="text-sm text-gray-300">{question.text}</span>
                <button 
                    onClick={() => setIsSolved(true)}
                    disabled={isSolved}
                    className={`px-4 py-1 rounded text-xs font-bold uppercase transition-colors ${isSolved ? 'bg-retro-green text-black' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
                >
                    {isSolved ? 'Completed' : 'Complete'}
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-2">
            <p className="text-sm text-gray-200 font-bold">{question.text}</p>
            
            <div className="flex flex-col md:flex-row gap-3">
                <form onSubmit={handleSubmit} className="flex-1 flex gap-2 relative">
                    <input 
                        type="text" 
                        value={isSolved ? question.answer : answer}
                        onChange={(e) => setAnswer(e.target.value)}
                        disabled={isSolved}
                        placeholder="thm{flag_format}"
                        className={`flex-1 bg-retro-bg border rounded px-3 py-2 text-sm font-mono outline-none transition-all ${
                            isSolved 
                                ? 'border-retro-green text-retro-green' 
                                : error 
                                    ? 'border-red-500 text-red-500 animate-[pulse_0.2s_ease-in-out_3]' 
                                    : 'border-retro-gray focus:border-retro-blue text-white'
                        }`}
                    />
                    {isSolved ? (
                        <div className="flex items-center text-retro-green gap-1 px-3 bg-retro-green/10 rounded border border-retro-green/20">
                            <CheckCircle size={16} />
                            <span className="text-xs font-bold uppercase">Correct</span>
                        </div>
                    ) : (
                        <button 
                            type="submit" 
                            className="bg-retro-card border border-gray-600 hover:border-white text-white px-4 py-2 rounded text-sm font-bold transition-colors uppercase"
                        >
                            Submit
                        </button>
                    )}
                </form>
                
                {!isSolved && (
                    <button 
                        onClick={getHint}
                        disabled={loadingHint}
                        className="text-retro-yellow hover:text-white transition-colors flex items-center gap-1 text-xs whitespace-nowrap px-3 py-2 border border-dashed border-retro-yellow/30 rounded hover:border-retro-yellow"
                    >
                        <HelpCircle size={14} />
                        {loadingHint ? 'Decrypting...' : 'Hint'}
                    </button>
                )}
            </div>
            {hint && !isSolved && (
                <div className="mt-2 p-3 bg-yellow-500/10 border-l-2 border-yellow-500 text-yellow-200 text-xs italic">
                    <span className="font-bold not-italic">HINT:</span> {hint}
                </div>
            )}
        </div>
    );
};

export default Room;
