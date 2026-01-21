import React, { useEffect, useState } from 'react';
import { UserProgress, Badge } from '../types';
import { generateEcoTip } from '../services/geminiService';

interface DashboardProps {
  user: { name: string; progress: UserProgress };
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const [dailyTip, setDailyTip] = useState('Consulting the eco-almanac...');

  useEffect(() => {
    const fetchTip = async () => {
      const tip = await generateEcoTip();
      setDailyTip(tip);
    };
    fetchTip();
  }, []);

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Quest Log: {user.name}</h2>
          <p className="text-slate-500 mt-1 font-medium">You've made a tangible impact today. Keep going!</p>
        </div>
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 flex items-center gap-5 max-w-sm">
          <div className="w-10 h-10 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center shrink-0">💡</div>
          <p className="text-xs font-semibold text-slate-600 leading-relaxed italic">
            "{dailyTip}"
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-7 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-5">
          <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center text-2xl shadow-sm">✨</div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1">Quest Points</p>
            <p className="text-3xl font-black text-slate-900">{user.progress.points}</p>
          </div>
        </div>
        <div className="bg-white p-7 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-5">
          <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center text-2xl shadow-sm">🌍</div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1">Global Standing</p>
            <p className="text-3xl font-black text-slate-900">Top 12%</p>
          </div>
        </div>
        <div className="bg-white p-7 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-5">
          <div className="w-14 h-14 bg-emerald-50 text-emerald-700 rounded-2xl flex items-center justify-center text-2xl shadow-sm">🔥</div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-1">Current Streak</p>
            <p className="text-3xl font-black text-slate-900">5 Days</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-slate-900 tracking-tight">Achievement Gallery</h3>
            <span className="text-emerald-800 text-sm font-bold cursor-pointer hover:text-emerald-600 transition-colors">Explorer Shop</span>
          </div>
          <div className="flex flex-wrap gap-5">
            {user.progress.badges.map((badge: Badge) => (
              <div key={badge.id} className="group relative">
                <div className="w-20 h-20 bg-slate-50 border border-slate-100 rounded-3xl flex items-center justify-center text-4xl shadow-sm cursor-help hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                  {badge.icon}
                </div>
                <div className="absolute top-full mt-3 left-1/2 -translate-x-1/2 w-48 bg-slate-900 text-white text-[10px] p-3 rounded-xl opacity-0 group-hover:opacity-100 transition-all pointer-events-none text-center z-20 shadow-xl border border-white/10 scale-95 group-hover:scale-100">
                  <p className="font-bold text-emerald-400 mb-1">{badge.name}</p>
                  <p className="text-slate-300 leading-relaxed">{badge.description}</p>
                </div>
              </div>
            ))}
            <div className="w-20 h-20 bg-slate-50 border border-dashed border-slate-200 rounded-3xl flex items-center justify-center text-slate-300 text-3xl">
              ?
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
          <h3 className="text-xl font-bold text-slate-900 tracking-tight mb-8">Quest Milestone</h3>
          <div className="space-y-8">
            <div>
              <div className="flex justify-between text-xs mb-3">
                <span className="font-bold text-slate-500 uppercase tracking-widest">Rank {user.progress.level} Adept</span>
                <span className="font-bold text-emerald-800">{user.progress.points} / 500 XP</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div 
                  className="bg-emerald-800 h-full rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${(user.progress.points / 500) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-50">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Journey Logs</p>
              <ul className="space-y-4">
                <li className="flex items-center gap-4 text-sm font-medium text-slate-600">
                  <span className="w-2 h-2 bg-emerald-600 rounded-full shadow-sm shadow-emerald-200"></span>
                  Completed "The Plastic Problem"
                  <span className="ml-auto text-[10px] font-bold text-slate-300 uppercase">2h ago</span>
                </li>
                <li className="flex items-center gap-4 text-sm font-medium text-slate-600">
                  <span className="w-2 h-2 bg-amber-500 rounded-full shadow-sm shadow-amber-200"></span>
                  Unlocked "Green Seed" achievement
                  <span className="ml-auto text-[10px] font-bold text-slate-300 uppercase">1d ago</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;