import React, { useState } from 'react';
import { Tournament, Match } from '../types';
import { Trophy, Calendar, Users, Info, GitBranch, ShieldAlert } from 'lucide-react';

interface TournamentDetailProps {
  tournament: Tournament;
  onJoin: () => void;
  isRegistered: boolean;
}

const BracketNode: React.FC<{ match: Match }> = ({ match }) => {
  const isCompleted = match.status === 'completed';
  const winnerId = isCompleted && match.scoreA !== null && match.scoreB !== null
    ? (match.scoreA > match.scoreB ? match.teamA.id : match.teamB.id)
    : null;

  return (
    <div className="w-64 bg-slate-900 border border-slate-700 rounded-lg overflow-hidden flex flex-col text-sm relative">
       {/* Connector Lines would ideally be SVG, simplified here with pseudo-logic or CSS in parent */}
       <div className={`p-2 flex justify-between items-center border-b border-slate-800 ${winnerId === match.teamA.id ? 'bg-neon-blue/10' : ''}`}>
          <span className={`font-medium truncate ${winnerId === match.teamA.id ? 'text-neon-blue' : 'text-slate-300'}`}>
             {match.teamA.name}
          </span>
          <span className="font-mono bg-slate-800 px-2 rounded text-xs">{match.scoreA ?? '-'}</span>
       </div>
       <div className={`p-2 flex justify-between items-center ${winnerId === match.teamB.id ? 'bg-neon-blue/10' : ''}`}>
          <span className={`font-medium truncate ${winnerId === match.teamB.id ? 'text-neon-blue' : 'text-slate-300'}`}>
             {match.teamB.name}
          </span>
          <span className="font-mono bg-slate-800 px-2 rounded text-xs">{match.scoreB ?? '-'}</span>
       </div>
       <div className="bg-slate-950 px-2 py-1 text-[10px] text-slate-500 flex justify-between">
          <span>Match #{match.id}</span>
          <span>{new Date(match.startTime).toLocaleDateString()}</span>
       </div>
    </div>
  );
};

const TournamentDetail: React.FC<TournamentDetailProps> = ({ tournament, onJoin, isRegistered }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'bracket' | 'rules' | 'participants'>('overview');
  const [joinedState, setJoinedState] = useState(isRegistered);

  const handleJoin = () => {
    setJoinedState(true);
    onJoin();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-800 rounded-2xl p-6 md:p-8 border border-slate-700 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
               <span className="bg-neon-blue text-xs font-bold px-2 py-1 rounded text-white">{tournament.game}</span>
               <span className="text-slate-400 text-sm flex items-center gap-1"><Calendar className="w-3 h-3"/> {new Date(tournament.startDate).toLocaleDateString()}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">{tournament.title}</h1>
            <p className="text-slate-400 max-w-xl">{tournament.description}</p>
          </div>

          <div className="flex flex-col items-end gap-3 min-w-[150px]">
             <div className="text-right">
                <p className="text-sm text-slate-500 uppercase font-bold">Prize Pool</p>
                <p className="text-3xl font-bold text-green-400">${tournament.prizePool}</p>
             </div>
             <button 
                onClick={handleJoin}
                disabled={joinedState}
                className={`px-8 py-3 rounded-xl font-bold shadow-lg transition-all transform active:scale-95 ${
                    joinedState 
                    ? 'bg-slate-700 text-slate-400 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-neon-blue to-neon-purple text-white hover:shadow-neon-blue/25'
                }`}
             >
                {joinedState ? 'Registered' : 'Join Tournament'}
             </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-slate-700 overflow-x-auto">
         {['overview', 'bracket', 'rules', 'participants'].map((tab) => (
           <button
             key={tab}
             onClick={() => setActiveTab(tab as any)}
             className={`px-4 py-3 font-medium text-sm capitalize whitespace-nowrap border-b-2 transition-colors ${
               activeTab === tab 
               ? 'border-neon-blue text-neon-blue' 
               : 'border-transparent text-slate-400 hover:text-white'
             }`}
           >
             {tab}
           </button>
         ))}
      </div>

      {/* Content */}
      <div className="min-h-[300px]">
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><Info className="w-5 h-5 text-neon-purple"/> Tournament Info</h3>
                <ul className="space-y-4">
                   <li className="flex justify-between border-b border-slate-700 pb-2">
                      <span className="text-slate-400">Format</span>
                      <span>{tournament.format}</span>
                   </li>
                   <li className="flex justify-between border-b border-slate-700 pb-2">
                      <span className="text-slate-400">Entry Fee</span>
                      <span>{tournament.entryFee === 0 ? 'Free' : `$${tournament.entryFee}`}</span>
                   </li>
                   <li className="flex justify-between border-b border-slate-700 pb-2">
                      <span className="text-slate-400">Max Teams</span>
                      <span>{tournament.maxTeams}</span>
                   </li>
                   <li className="flex justify-between border-b border-slate-700 pb-2">
                      <span className="text-slate-400">Current Participants</span>
                      <span>{tournament.registeredCount}</span>
                   </li>
                </ul>
             </div>
          </div>
        )}

        {activeTab === 'bracket' && (
          <div className="overflow-x-auto pb-4 custom-scrollbar">
             <div className="min-w-[800px] flex gap-12 p-4">
                {tournament.rounds.map((round, roundIndex) => (
                   <div key={roundIndex} className="flex flex-col justify-around gap-8">
                      <h4 className="text-center text-slate-500 font-bold uppercase tracking-wider mb-4">
                          {roundIndex === tournament.rounds.length - 1 ? 'Finals' : `Round ${roundIndex + 1}`}
                      </h4>
                      <div className="flex flex-col justify-around h-full gap-8">
                        {round.map(match => (
                            <BracketNode key={match.id} match={match} />
                        ))}
                      </div>
                   </div>
                ))}
             </div>
          </div>
        )}

        {activeTab === 'rules' && (
           <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><ShieldAlert className="w-5 h-5 text-red-400"/> Rules & Regulations</h3>
              <ul className="list-disc list-inside space-y-2 text-slate-300">
                 {tournament.rules.map((rule, idx) => (
                    <li key={idx}>{rule}</li>
                 ))}
                 <li>All players must use anti-cheat software.</li>
                 <li>Disputes must be reported within 15 minutes of match end.</li>
              </ul>
           </div>
        )}
        
        {activeTab === 'participants' && (
           <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
             <p className="text-slate-400 italic">Participant list hidden for privacy until tournament start.</p>
           </div>
        )}
      </div>
    </div>
  );
};

export default TournamentDetail;
