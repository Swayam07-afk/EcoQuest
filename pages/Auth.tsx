
import React, { useState } from 'react';

interface AuthProps {
  onLogin: (name: string) => void;
}

const LogoIcon = ({ className = "w-8 h-8" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} text-white`}>
    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" fill="currentColor" fillOpacity="0.2"/>
    <path d="M12 2C12 2 19 7 19 12C19 15.866 15.866 19 12 19C8.13401 19 5 15.866 5 12C5 7 12 2 12 2Z" fill="currentColor"/>
    <path d="M12 2V19" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M12 7L15 10" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M12 7L9 10" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name || email) {
      onLogin(name || email.split('@')[0]);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-[10%] -left-[5%] w-[50%] h-[50%] bg-emerald-100/20 rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-[10%] -right-[5%] w-[50%] h-[50%] bg-slate-200/30 rounded-full blur-[120px]"></div>
      </div>

      <div className="w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/60 p-12 relative z-10 border border-white">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-800 rounded-3xl text-white mb-6 shadow-xl shadow-emerald-900/20 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
            <LogoIcon className="w-10 h-10" />
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">EcoQuest</h1>
          <p className="text-slate-400 mt-3 text-sm font-medium tracking-tight">The journey to a sustainable planet starts here.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <div className="space-y-1.5">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Full Name</label>
              <input
                type="text"
                required
                className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-emerald-800/5 focus:border-emerald-800/40 outline-none transition-all placeholder:text-slate-300 text-slate-700 font-medium"
                placeholder="Adventurer Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Email Address</label>
            <input
              type="email"
              required
              className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-emerald-800/5 focus:border-emerald-800/40 outline-none transition-all placeholder:text-slate-300 text-slate-700 font-medium"
              placeholder="hero@ecoquest.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Password</label>
            <input
              type="password"
              required
              className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-emerald-800/5 focus:border-emerald-800/40 outline-none transition-all placeholder:text-slate-300 text-slate-700 font-medium"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-slate-900 hover:bg-emerald-900 text-white font-bold py-5 rounded-2xl transition-all shadow-xl hover:shadow-emerald-900/30 mt-8 active:scale-[0.97] text-lg"
          >
            {isLogin ? 'Enter Quest' : 'Register Hero'}
          </button>
        </form>

        <div className="mt-12 pt-8 border-t border-slate-50 text-center">
          <p className="text-slate-400 text-sm font-medium">
            {isLogin ? "Ready to join the movement?" : "Already an adventurer?"}{' '}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-emerald-800 font-bold hover:text-emerald-600 transition-colors ml-1"
            >
              {isLogin ? 'Sign up' : 'Log in'}
            </button>
          </p>
        </div>
      </div>
      
      <div className="absolute bottom-8 text-center w-full">
        <p className="text-[10px] font-bold text-slate-300 uppercase tracking-[0.4em]">EcoQuest v2.0 • 2024</p>
      </div>
    </div>
  );
};

export default Auth;
