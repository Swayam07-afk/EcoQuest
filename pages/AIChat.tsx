import React, { useState, useRef, useEffect } from 'react';
import { askEcoBot } from '../services/geminiService';
import { ChatMessage } from '../types';

const AIChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', content: "Salutations, Explorer! I'm your Eco-Bot guide. Ready to optimize your quest for a greener planet? Ask me anything about conservation, renewable energy, or sustainable living. 🌿", timestamp: Date.now() }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg: ChatMessage = { role: 'user', content: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const response = await askEcoBot(input);
    const botMsg: ChatMessage = { role: 'model', content: response || "My link to the green-net was briefly interrupted.", timestamp: Date.now() };
    setMessages(prev => [...prev, botMsg]);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto h-[75vh] flex flex-col bg-white rounded-[2rem] shadow-xl border border-slate-100 overflow-hidden">
      <div className="bg-slate-900 p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-800 rounded-2xl flex items-center justify-center text-3xl shadow-inner">🤖</div>
          <div>
            <h2 className="text-white font-bold tracking-tight">Eco-Bot Assistant</h2>
            <span className="text-emerald-400 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
              Quest Support Online
            </span>
          </div>
        </div>
        <div className="text-slate-500 text-xs font-semibold bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
          AI Guided
        </div>
      </div>

      <div ref={scrollRef} className="flex-grow overflow-y-auto p-8 space-y-8 bg-slate-50/30">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} fade-in`}>
            <div className={`max-w-[75%] rounded-3xl p-5 text-[15px] leading-relaxed shadow-sm ${
              msg.role === 'user' 
                ? 'bg-emerald-800 text-white rounded-tr-none' 
                : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'
            }`}>
              {msg.content}
              <div className={`text-[10px] mt-3 font-bold uppercase tracking-tighter ${msg.role === 'user' ? 'text-emerald-300/60' : 'text-slate-300'}`}>
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-100 rounded-3xl rounded-tl-none p-5 shadow-sm">
              <div className="flex gap-1.5">
                <div className="w-2 h-2 bg-emerald-800/40 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-emerald-800/40 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-2 h-2 bg-emerald-800/40 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSend} className="p-6 bg-white border-t border-slate-50 flex gap-4">
        <input 
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your environmental inquiry..."
          className="flex-grow px-6 py-4 bg-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-emerald-800/5 focus:bg-white transition-all text-sm font-medium border border-transparent focus:border-emerald-800/20"
        />
        <button 
          disabled={loading}
          className="w-14 h-14 bg-slate-900 hover:bg-emerald-900 disabled:bg-slate-200 text-white rounded-2xl flex items-center justify-center transition-all active:scale-90 shadow-lg shadow-slate-200 hover:shadow-emerald-900/20"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>
      </form>
    </div>
  );
};

export default AIChat;