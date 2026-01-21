
import React from 'react';
import { UserProgress } from '../types';

interface NavbarProps {
  user: { name: string; progress: UserProgress } | null;
  onLogout: () => void;
  currentPage: string;
  setPage: (page: string) => void;
}

const LogoIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white">
    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" fill="currentColor" fillOpacity="0.2"/>
    <path d="M12 2C12 2 19 7 19 12C19 15.866 15.866 19 12 19C8.13401 19 5 15.866 5 12C5 7 12 2 12 2Z" fill="currentColor"/>
    <path d="M12 2V19" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M12 7L15 10" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M12 7L9 10" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const Navbar: React.FC<NavbarProps> = ({ user, onLogout, currentPage, setPage }) => {
  if (!user) return null;

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => setPage('dashboard')}
        >
          <div className="w-10 h-10 bg-emerald-800 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-900/10 group-hover:scale-105 transition-transform">
            <LogoIcon />
          </div>
          <span className="text-xl font-bold text-slate-900 hidden sm:inline tracking-tight">EcoQuest</span>
        </div>

        <div className="flex items-center gap-4 sm:gap-8">
          <button 
            onClick={() => setPage('dashboard')}
            className={`text-sm font-semibold transition-colors ${currentPage === 'dashboard' ? 'text-emerald-800' : 'text-slate-500 hover:text-emerald-800'}`}
          >
            Dashboard
          </button>
          <button 
            onClick={() => setPage('lessons')}
            className={`text-sm font-semibold transition-colors ${currentPage === 'lessons' ? 'text-emerald-800' : 'text-slate-500 hover:text-emerald-800'}`}
          >
            Quests
          </button>
          <button 
            onClick={() => setPage('bot')}
            className={`text-sm font-semibold transition-colors ${currentPage === 'bot' ? 'text-emerald-800' : 'text-slate-500 hover:text-emerald-800'}`}
          >
            Eco-Bot
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex flex-col items-end mr-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Rank {user.progress.level} Adept</span>
            <span className="text-sm font-bold text-emerald-900">{user.progress.points} XP</span>
          </div>
          <button 
            onClick={onLogout}
            className="p-2 text-slate-400 hover:text-rose-600 transition-colors"
            title="Logout"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
