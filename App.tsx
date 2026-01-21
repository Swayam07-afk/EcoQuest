import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Lessons from './pages/Lessons';
import AIChat from './pages/AIChat';
import { UserProgress } from './types';
import { INITIAL_USER_PROGRESS } from './constants';

const App: React.FC = () => {
  const [user, setUser] = useState<{ name: string; progress: UserProgress } | null>(null);
  const [currentPage, setCurrentPage] = useState('dashboard');

  const handleLogin = (name: string) => {
    setUser({ name, progress: INITIAL_USER_PROGRESS });
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleLessonComplete = (lessonId: string, points: number) => {
    if (!user) return;
    
    const newProgress = {
      ...user.progress,
      points: user.progress.points + points,
      completedLessons: [...user.progress.completedLessons, lessonId],
      level: Math.floor((user.progress.points + points) / 500) + 1
    };
    
    if (newProgress.level > user.progress.level) {
      newProgress.badges.push({
        id: `lv${newProgress.level}`,
        name: `Level ${newProgress.level} Hero`,
        icon: '🥈',
        description: `Reached Level ${newProgress.level}!`
      });
    }

    setUser({ ...user, progress: newProgress });
  };

  if (!user) {
    return (
      <div className="page-enter">
        <Auth onLogin={handleLogin} />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col pb-12">
      <Navbar 
        user={user} 
        onLogout={handleLogout} 
        currentPage={currentPage}
        setPage={setCurrentPage}
      />
      
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 pt-8">
        {/* The 'key' prop forces React to treat this div as a new element on every page change, triggering CSS animations */}
        <div key={currentPage} className="page-enter">
          {currentPage === 'dashboard' && <Dashboard user={user} />}
          {currentPage === 'lessons' && (
            <Lessons 
              completedLessons={user.progress.completedLessons} 
              onComplete={handleLessonComplete} 
            />
          )}
          {currentPage === 'bot' && <AIChat />}
        </div>
      </main>

      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 bg-slate-900/90 backdrop-blur-md text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-8 z-50">
        <button onClick={() => setCurrentPage('dashboard')} className={currentPage === 'dashboard' ? 'text-emerald-400' : 'text-slate-400'}>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
        </button>
        <button onClick={() => setCurrentPage('lessons')} className={currentPage === 'lessons' ? 'text-emerald-400' : 'text-slate-400'}>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.246.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
        </button>
        <button onClick={() => setCurrentPage('bot')} className={currentPage === 'bot' ? 'text-emerald-400' : 'text-slate-400'}>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
        </button>
      </div>
    </div>
  );
};

export default App;