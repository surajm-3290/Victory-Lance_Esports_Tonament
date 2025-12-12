import React from 'react';
import { Trophy, Calendar, DollarSign, Users } from 'lucide-react';

interface CreateTournamentProps {
  onCancel: () => void;
}

const CreateTournament: React.FC<CreateTournamentProps> = ({ onCancel }) => {
  return (
    <div className="max-w-2xl mx-auto bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden animate-fade-in">
       <div className="p-6 border-b border-slate-700 bg-slate-800/50">
          <h2 className="text-2xl font-bold flex items-center gap-2">
             <Trophy className="w-6 h-6 text-neon-purple" /> Create Tournament
          </h2>
          <p className="text-slate-400 text-sm mt-1">Setup your arena and invite the challengers.</p>
       </div>
       
       <form className="p-6 space-y-6">
          <div className="space-y-4">
             <div>
                <label className="block text-sm font-bold text-slate-300 mb-2">Tournament Title</label>
                <input type="text" placeholder="e.g. Saturday Night Showdown" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-neon-purple" />
             </div>

             <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="block text-sm font-bold text-slate-300 mb-2">Game Title</label>
                   <select className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-neon-purple">
                      <optgroup label="Mobile">
                        <option>BGMI</option>
                        <option>Free Fire MAX</option>
                        <option>Call of Duty: Mobile</option>
                        <option>Ludo King</option>
                        <option>Clash Royale</option>
                      </optgroup>
                      <optgroup label="PC & Console">
                        <option>Valorant</option>
                        <option>CS2</option>
                        <option>League of Legends</option>
                        <option>Dota 2</option>
                        <option>FIFA 25</option>
                        <option>Rocket League</option>
                        <option>GTA V</option>
                      </optgroup>
                   </select>
                </div>
                <div>
                   <label className="block text-sm font-bold text-slate-300 mb-2">Format</label>
                   <select className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-neon-purple">
                      <option>Battle Royale (Squad)</option>
                      <option>Battle Royale (Solo)</option>
                      <option>5v5</option>
                      <option>4v4</option>
                      <option>1v1</option>
                      <option>Single Elimination</option>
                   </select>
                </div>
             </div>

             <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="block text-sm font-bold text-slate-300 mb-2 flex items-center gap-2"><DollarSign className="w-4 h-4"/> Entry Fee</label>
                   <input type="number" placeholder="0.00" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-neon-purple" />
                </div>
                <div>
                   <label className="block text-sm font-bold text-slate-300 mb-2 flex items-center gap-2"><Users className="w-4 h-4"/> Max Teams</label>
                   <select className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-neon-purple">
                      <option>16 Teams</option>
                      <option>25 Teams</option>
                      <option>50 Teams</option>
                      <option>100 Teams</option>
                   </select>
                </div>
             </div>
             
             <div>
                <label className="block text-sm font-bold text-slate-300 mb-2 flex items-center gap-2"><Calendar className="w-4 h-4"/> Start Date & Time</label>
                <input type="datetime-local" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-neon-purple" />
             </div>

             <div>
                <label className="block text-sm font-bold text-slate-300 mb-2">Description & Rules</label>
                <textarea rows={4} placeholder="Describe the tournament rules, map pool, scoring system..." className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-neon-purple"></textarea>
             </div>
          </div>

          <div className="flex gap-4 pt-4 border-t border-slate-700">
             <button type="button" onClick={onCancel} className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 rounded-xl transition-colors">
                Cancel
             </button>
             <button type="button" onClick={onCancel} className="flex-1 bg-gradient-to-r from-neon-purple to-pink-600 hover:opacity-90 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-neon-purple/20">
                Launch Tournament
             </button>
          </div>
       </form>
    </div>
  );
};

export default CreateTournament;
