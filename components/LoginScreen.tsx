import React, { useState } from 'react';
import { Gamepad2, ArrowRight, Mail, Lock, Github } from 'lucide-react';

interface LoginScreenProps {
  onLogin: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background FX */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-neon-blue/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-neon-purple/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="z-10 w-full max-w-md p-6 animate-fade-in-up">
        <div className="text-center mb-8">
           <div className="w-16 h-16 bg-gradient-to-tr from-neon-blue to-neon-purple rounded-2xl mx-auto flex items-center justify-center mb-4 shadow-lg shadow-neon-blue/20 rotate-3 transform hover:rotate-6 transition-transform">
             <Gamepad2 className="w-8 h-8 text-white" />
           </div>
           <h1 className="text-4xl font-black italic tracking-tighter text-white mb-2">VICTORY LANE</h1>
           <p className="text-slate-400">The Ultimate Esports Tournament Platform</p>
        </div>

        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 shadow-2xl">
           <div className="flex gap-4 mb-6">
              <button 
                onClick={() => setIsLogin(true)}
                className={`flex-1 pb-2 border-b-2 font-medium transition-colors ${isLogin ? 'border-neon-blue text-white' : 'border-transparent text-slate-500'}`}
              >
                Login
              </button>
              <button 
                onClick={() => setIsLogin(false)}
                className={`flex-1 pb-2 border-b-2 font-medium transition-colors ${!isLogin ? 'border-neon-blue text-white' : 'border-transparent text-slate-500'}`}
              >
                Sign Up
              </button>
           </div>

           <form onSubmit={(e) => { e.preventDefault(); onLogin(); }} className="space-y-4">
              <div className="space-y-2">
                 <label className="text-xs font-bold text-slate-400 uppercase">Email</label>
                 <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input type="email" placeholder="player@example.com" className="w-full bg-slate-950 border border-slate-800 rounded-lg py-3 pl-10 pr-4 text-white focus:border-neon-blue focus:outline-none transition-colors" />
                 </div>
              </div>
              <div className="space-y-2">
                 <label className="text-xs font-bold text-slate-400 uppercase">Password</label>
                 <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input type="password" placeholder="••••••••" className="w-full bg-slate-950 border border-slate-800 rounded-lg py-3 pl-10 pr-4 text-white focus:border-neon-blue focus:outline-none transition-colors" />
                 </div>
              </div>

              {!isLogin && (
                 <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase">Confirm Password</label>
                    <div className="relative">
                       <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                       <input type="password" placeholder="••••••••" className="w-full bg-slate-950 border border-slate-800 rounded-lg py-3 pl-10 pr-4 text-white focus:border-neon-blue focus:outline-none transition-colors" />
                    </div>
                 </div>
              )}

              <button className="w-full bg-gradient-to-r from-neon-blue to-neon-purple hover:opacity-90 text-white font-bold py-3 rounded-xl shadow-lg shadow-neon-blue/25 transition-all flex items-center justify-center gap-2 group mt-6">
                {isLogin ? 'Enter Arena' : 'Join the Ranks'} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
           </form>

           <div className="mt-6 flex items-center gap-4">
              <div className="h-px bg-slate-800 flex-1"></div>
              <span className="text-xs text-slate-500">OR CONTINUE WITH</span>
              <div className="h-px bg-slate-800 flex-1"></div>
           </div>

           <div className="mt-6 flex gap-3">
              <button className="flex-1 bg-slate-800 hover:bg-slate-700 text-white py-2 rounded-lg text-sm font-medium transition-colors">
                 Google
              </button>
              <button className="flex-1 bg-slate-800 hover:bg-slate-700 text-white py-2 rounded-lg text-sm font-medium transition-colors">
                 Discord
              </button>
           </div>
        </div>
        
        <p className="text-center text-slate-500 text-xs mt-8">
           By continuing, you agree to our <span className="text-neon-blue cursor-pointer hover:underline">Terms of Service</span> and <span className="text-neon-blue cursor-pointer hover:underline">Privacy Policy</span>.
        </p>
      </div>
    </div>
  );
};

export default LoginScreen;
