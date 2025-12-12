import React, { useState } from 'react';
import { Match, Team } from '../types';
import { Swords, Upload, MessageSquare, AlertTriangle, CheckCircle } from 'lucide-react';

interface MatchRoomProps {
  match: Match;
  currentUserTeamId?: string;
  onNavigateBack: () => void;
}

const MatchRoom: React.FC<MatchRoomProps> = ({ match, currentUserTeamId, onNavigateBack }) => {
  const [scoreA, setScoreA] = useState<string>('');
  const [scoreB, setScoreB] = useState<string>('');
  const [status, setStatus] = useState<'pending' | 'submitting' | 'submitted' | 'disputed'>('pending');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate API call
    setTimeout(() => {
        setStatus('submitted');
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
         <button onClick={onNavigateBack} className="text-slate-400 hover:text-white transition-colors">&larr; Back to Dashboard</button>
         <div className="px-3 py-1 bg-red-500/10 text-red-400 border border-red-500/20 rounded-full text-xs font-bold uppercase tracking-wider animate-pulse">
            Live Match Room
         </div>
      </div>

      {/* Versus Banner */}
      <div className="bg-slate-800 rounded-3xl p-8 border border-slate-700 shadow-2xl relative overflow-hidden">
         <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/5 via-transparent to-neon-purple/5"></div>
         
         <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
            {/* Team A */}
            <div className="flex flex-col items-center gap-4 text-center md:text-left md:items-start flex-1">
               <div className="w-20 h-20 bg-slate-700 rounded-full flex items-center justify-center text-3xl overflow-hidden border-2 border-slate-600">
                  <img src={match.teamA.logo} alt={match.teamA.name} className="w-full h-full object-cover" />
               </div>
               <div>
                  <h2 className="text-2xl font-bold">{match.teamA.name}</h2>
                  <p className="text-slate-400 text-sm">Members: {match.teamA.members.length}</p>
               </div>
            </div>

            {/* VS */}
            <div className="flex flex-col items-center">
               <Swords className="w-12 h-12 text-slate-500 mb-2" />
               <div className="text-4xl font-black italic text-slate-700">VS</div>
            </div>

            {/* Team B */}
            <div className="flex flex-col items-center gap-4 text-center md:text-right md:items-end flex-1">
               <div className="w-20 h-20 bg-slate-700 rounded-full flex items-center justify-center text-3xl overflow-hidden border-2 border-slate-600">
                  <img src={match.teamB.logo} alt={match.teamB.name} className="w-full h-full object-cover" />
               </div>
               <div>
                  <h2 className="text-2xl font-bold">{match.teamB.name}</h2>
                  <p className="text-slate-400 text-sm">Members: {match.teamB.members.length}</p>
               </div>
            </div>
         </div>
      </div>

      {/* Action Area */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         {/* Submit Scores */}
         <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
            <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
               <Upload className="w-5 h-5 text-neon-blue"/> Submit Result
            </h3>
            
            {status === 'submitted' ? (
               <div className="h-48 flex flex-col items-center justify-center text-center space-y-3 bg-slate-900/50 rounded-xl border border-green-500/20">
                  <CheckCircle className="w-12 h-12 text-green-500" />
                  <h4 className="text-xl font-bold text-green-500">Results Submitted</h4>
                  <p className="text-slate-400 text-sm">Waiting for admin verification...</p>
               </div>
            ) : (
               <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="flex gap-4 items-center justify-center">
                     <div className="text-center">
                        <label className="block text-xs text-slate-500 mb-1">{match.teamA.name}</label>
                        <input 
                           type="number" 
                           value={scoreA}
                           onChange={(e) => setScoreA(e.target.value)}
                           className="w-20 h-16 bg-slate-900 border border-slate-700 rounded-lg text-center text-2xl font-bold focus:border-neon-blue focus:outline-none"
                           placeholder="0"
                        />
                     </div>
                     <span className="text-slate-600 font-bold">-</span>
                     <div className="text-center">
                        <label className="block text-xs text-slate-500 mb-1">{match.teamB.name}</label>
                        <input 
                           type="number" 
                           value={scoreB}
                           onChange={(e) => setScoreB(e.target.value)}
                           className="w-20 h-16 bg-slate-900 border border-slate-700 rounded-lg text-center text-2xl font-bold focus:border-neon-blue focus:outline-none"
                           placeholder="0"
                        />
                     </div>
                  </div>

                  <div>
                     <label className="block text-sm text-slate-400 mb-2">Proof of Result (Screenshot)</label>
                     <div className="border-2 border-dashed border-slate-700 rounded-xl p-8 text-center hover:border-slate-500 transition-colors cursor-pointer bg-slate-900/30">
                        <input type="file" className="hidden" />
                        <Upload className="w-8 h-8 text-slate-500 mx-auto mb-2" />
                        <span className="text-sm text-slate-400">Click to upload screenshot</span>
                     </div>
                  </div>

                  <button 
                     type="submit" 
                     className="w-full bg-neon-blue hover:bg-blue-600 text-white font-bold py-3 rounded-xl transition-colors disabled:opacity-50"
                     disabled={status === 'submitting' || !scoreA || !scoreB}
                  >
                     {status === 'submitting' ? 'Submitting...' : 'Confirm Final Score'}
                  </button>
               </form>
            )}
         </div>

         {/* Match Chat / Dispute */}
         <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 flex flex-col">
             <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-lg flex items-center gap-2">
                   <MessageSquare className="w-5 h-5 text-neon-purple"/> Match Lobby
                </h3>
                <button 
                  onClick={() => setStatus('disputed')}
                  className="text-xs flex items-center gap-1 text-red-400 hover:text-red-300 border border-red-500/30 px-3 py-1 rounded-full hover:bg-red-500/10 transition-colors"
                >
                   <AlertTriangle className="w-3 h-3"/> Report Issue
                </button>
             </div>

             <div className="flex-1 bg-slate-900 rounded-xl p-4 mb-4 overflow-y-auto h-64 border border-slate-800 space-y-3">
                <div className="text-xs text-center text-slate-600 my-2">Match Started - Good Luck!</div>
                <div className="flex gap-2">
                   <div className="w-6 h-6 rounded-full bg-slate-700 flex-shrink-0"></div>
                   <div className="bg-slate-800 p-2 rounded-lg rounded-tl-none text-sm text-slate-300">
                      GLHF!
                   </div>
                </div>
                {status === 'disputed' && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-2 rounded text-xs text-center">
                        A dispute ticket has been opened for this match. An admin will join shortly.
                    </div>
                )}
             </div>

             <div className="flex gap-2">
                <input 
                   type="text" 
                   placeholder="Type a message..." 
                   className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-neon-purple"
                />
                <button className="bg-slate-700 hover:bg-neon-purple text-white px-4 py-2 rounded-lg font-medium transition-colors">
                   Send
                </button>
             </div>
         </div>
      </div>
    </div>
  );
};

export default MatchRoom;
