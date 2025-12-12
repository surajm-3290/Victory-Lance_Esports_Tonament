import React from 'react';
import { User } from '../types';
import { Award, Gamepad, Settings, Headphones, Share2, Shield, Activity } from 'lucide-react';

interface ProfileProps {
  user: User;
}

const Profile: React.FC<ProfileProps> = ({ user }) => {
  return (
    <div className="space-y-6 animate-fade-in">
       {/* Hero Section */}
       <div className="bg-slate-800 rounded-2xl overflow-hidden border border-slate-700">
          <div className="h-48 bg-gradient-to-r from-indigo-900 to-purple-900 relative">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30"></div>
             <button className="absolute top-4 right-4 bg-black/30 hover:bg-black/50 p-2 rounded-full text-white backdrop-blur transition-colors">
                <Share2 className="w-5 h-5" />
             </button>
          </div>
          <div className="px-8 pb-8 flex flex-col md:flex-row items-end -mt-16 gap-6">
             <div className="relative">
                <img src={user.avatar} alt={user.username} className="w-32 h-32 rounded-2xl border-4 border-slate-800 shadow-xl" />
                <div className="absolute -bottom-2 -right-2 bg-green-500 w-6 h-6 rounded-full border-4 border-slate-800"></div>
             </div>
             <div className="flex-1 mb-2">
                <h1 className="text-3xl font-bold text-white flex items-center gap-2">
                   {user.username} <Shield className="w-5 h-5 text-neon-blue fill-current" />
                </h1>
                <p className="text-slate-400">Member since 2023 • Team Captain</p>
             </div>
             <div className="flex gap-3 mb-2">
                <button className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors">
                   <Settings className="w-4 h-4" /> Settings
                </button>
                <button className="bg-neon-blue hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                   Edit Profile
                </button>
             </div>
          </div>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Stats Column */}
          <div className="space-y-6">
             <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                   <Activity className="w-5 h-5 text-neon-purple" /> Performance
                </h3>
                <div className="grid grid-cols-2 gap-4 mb-6">
                   <div className="bg-slate-900 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-white">{user.wins}</div>
                      <div className="text-xs text-slate-500 uppercase font-bold">Wins</div>
                   </div>
                   <div className="bg-slate-900 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-white">{user.losses}</div>
                      <div className="text-xs text-slate-500 uppercase font-bold">Losses</div>
                   </div>
                </div>
                
                <div className="space-y-4">
                   <div>
                      <div className="flex justify-between text-sm mb-1">
                         <span className="text-slate-400">Win Rate</span>
                         <span className="text-neon-blue font-bold">70%</span>
                      </div>
                      <div className="h-2 bg-slate-900 rounded-full overflow-hidden">
                         <div className="h-full bg-neon-blue w-[70%]"></div>
                      </div>
                   </div>
                   <div>
                      <div className="flex justify-between text-sm mb-1">
                         <span className="text-slate-400">Headshot %</span>
                         <span className="text-neon-purple font-bold">45%</span>
                      </div>
                      <div className="h-2 bg-slate-900 rounded-full overflow-hidden">
                         <div className="h-full bg-neon-purple w-[45%]"></div>
                      </div>
                   </div>
                </div>
             </div>

             <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                   <Headphones className="w-5 h-5 text-slate-400" /> Support
                </h3>
                <p className="text-sm text-slate-400 mb-4">Need help with a match or account?</p>
                <button className="w-full bg-slate-700 hover:bg-slate-600 text-white py-2 rounded-lg font-medium transition-colors">
                   Open Support Ticket
                </button>
             </div>
          </div>

          {/* Main Column */}
          <div className="md:col-span-2 space-y-6">
             {/* Connected Games */}
             <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                   <Gamepad className="w-5 h-5 text-green-400" /> Linked Accounts
                </h3>
                <div className="space-y-3">
                   <div className="flex justify-between items-center bg-slate-900/50 p-4 rounded-lg border border-slate-800">
                      <div className="flex items-center gap-3">
                         <div className="w-10 h-10 bg-red-500 rounded flex items-center justify-center font-bold text-white">R</div>
                         <div>
                            <p className="font-bold text-white">Riot Games</p>
                            <p className="text-xs text-slate-500">ShadowSlayer#NA1</p>
                         </div>
                      </div>
                      <span className="text-xs bg-green-500/10 text-green-500 px-2 py-1 rounded border border-green-500/20">Connected</span>
                   </div>
                   <div className="flex justify-between items-center bg-slate-900/50 p-4 rounded-lg border border-slate-800">
                      <div className="flex items-center gap-3">
                         <div className="w-10 h-10 bg-slate-700 rounded flex items-center justify-center font-bold text-white">S</div>
                         <div>
                            <p className="font-bold text-white">Steam</p>
                            <p className="text-xs text-slate-500">Not Connected</p>
                         </div>
                      </div>
                      <button className="text-xs bg-slate-700 hover:bg-white hover:text-black text-white px-3 py-1 rounded transition-colors">Connect</button>
                   </div>
                </div>
             </div>

             {/* Badges */}
             <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                   <Award className="w-5 h-5 text-yellow-500" /> Achievements
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                   {user.badges.map((badge, i) => (
                      <div key={i} className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col items-center text-center gap-2 hover:border-yellow-500/50 transition-colors cursor-default">
                         <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400/20 to-orange-500/20 flex items-center justify-center">
                            <Award className="w-6 h-6 text-yellow-500" />
                         </div>
                         <span className="text-sm font-bold text-slate-200">{badge}</span>
                      </div>
                   ))}
                   <div className="bg-slate-900/50 p-4 rounded-xl border border-dashed border-slate-800 flex flex-col items-center text-center gap-2 justify-center opacity-50">
                      <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center">
                         <span className="text-xl font-bold text-slate-600">?</span>
                      </div>
                      <span className="text-xs font-bold text-slate-500">Hidden</span>
                   </div>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
};

export default Profile;
