import React, { useState, useEffect, useRef } from 'react';
import { X, Terminal as TerminalIcon, Send, Minimize2, Maximize2 } from 'lucide-react';
import { getMentorResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

const Terminal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'system', text: 'Initializing HackBot v2.5...', timestamp: Date.now() },
    { role: 'model', text: 'System online. How can I assist with your penetration testing today?', timestamp: Date.now() }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    // Prepare history for context
    const history = messages
      .filter(m => m.role !== 'system')
      .map(m => ({ role: m.role, text: m.text }));

    const responseText = await getMentorResponse(userMsg.text, history);
    
    const botMsg: ChatMessage = { role: 'model', text: responseText, timestamp: Date.now() };
    setMessages(prev => [...prev, botMsg]);
    setIsLoading(false);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 p-4 bg-retro-green text-black rounded-full shadow-[0_0_15px_rgba(0,255,65,0.6)] hover:bg-white transition-all z-50 border-2 border-retro-green animate-pulse-slow group"
      >
        <TerminalIcon size={24} />
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-retro-card text-retro-green px-2 py-1 text-xs border border-retro-green opacity-0 group-hover:opacity-100 whitespace-nowrap transition-opacity pointer-events-none">
          Open Mentor Terminal
        </span>
      </button>
    );
  }

  if (isMinimized) {
    return (
      <div className="fixed bottom-0 right-6 w-72 bg-retro-card border-x-2 border-t-2 border-retro-green rounded-t-lg z-50 cursor-pointer" onClick={() => setIsMinimized(false)}>
        <div className="flex items-center justify-between p-2 bg-retro-green/10">
          <div className="flex items-center gap-2 text-retro-green font-mono text-sm">
            <TerminalIcon size={14} />
            <span>HackBot_Terminal</span>
          </div>
          <div className="flex gap-2">
            <button onClick={(e) => { e.stopPropagation(); setIsMinimized(false); }} className="text-retro-green hover:text-white">
              <Maximize2 size={14} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); setIsOpen(false); }} className="text-retro-green hover:text-red-500">
              <X size={14} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 md:w-[500px] h-[500px] bg-retro-bg border-2 border-retro-green rounded-lg shadow-[0_0_20px_rgba(0,255,65,0.15)] z-50 flex flex-col font-mono overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-2 bg-retro-green text-black">
        <div className="flex items-center gap-2 font-bold text-sm">
          <TerminalIcon size={16} />
          <span>HackBot v2.5 [CONNECTED]</span>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setIsMinimized(true)} className="hover:text-white transition-colors">
            <Minimize2 size={16} />
          </button>
          <button onClick={() => setIsOpen(false)} className="hover:text-red-900 transition-colors">
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Output */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 text-sm scrollbar-thin scrollbar-thumb-retro-green scrollbar-track-transparent bg-black/50">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div 
              className={`max-w-[85%] p-3 rounded-lg ${
                msg.role === 'user' 
                  ? 'bg-retro-green/20 text-retro-green border border-retro-green/50' 
                  : msg.role === 'system'
                  ? 'text-gray-500 text-xs italic w-full text-center'
                  : 'text-gray-300'
              }`}
            >
              {msg.role === 'model' && <span className="text-retro-green font-bold mr-2">{'>'}</span>}
              <span className="whitespace-pre-wrap">{msg.text}</span>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="text-retro-green animate-pulse pl-2">
            Processing neural input...
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-3 bg-retro-card border-t border-retro-green/30 flex gap-2">
        <span className="text-retro-green animate-pulse">{'>'}</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter command or question..."
          className="flex-1 bg-transparent border-none outline-none text-retro-green font-mono text-sm placeholder-retro-green/30"
          autoFocus
        />
        <button type="submit" className="text-retro-green hover:text-white disabled:opacity-50">
          <Send size={16} />
        </button>
      </form>
    </div>
  );
};

export default Terminal;
