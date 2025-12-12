import React from 'react';
import { User, Match, Tournament } from '../types';
import { Clock, TrendingUp, Shield, Target, Crosshair, Trophy, Gift, Play, ChevronRight, CalendarCheck } from 'lucide-react';

interface DashboardProps {
  user: User;
  upcomingMatches: Match[];
  liveTournaments: Tournament[];
  registeredTournamentIds: Set<string>;
  onNavigate: (type: any, id?: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, upcomingMatches, liveTournaments, registeredTournamentIds, onNavigate }) => {
  
  const myActiveTournaments = liveTournaments.filter(t => registeredTournamentIds.has(t.id));

  const getTournamentAction = (tournamentId: string) => {
    // Check if there is a match for this tournament that is ready to play
    const activeMatch = upcomingMatches.find(m => 
        m.tournamentId === tournamentId && 
        (m.status === 'scheduled' || m.status === 'live')
    );

    if (activeMatch) {
        return {
            label: 'Start Match',
            subLabel: 'Lobby Open',
            icon: Play,
            primary: true,
            onClick: () => onNavigate('match-room', activeMatch.id)
        };
    }

    return {
        label: 'View Lobby',
        subLabel: 'Registered',
        icon: ChevronRight,
        primary: false,
        onClick: () => onNavigate('tournament-detail', tournamentId)
    };
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome & Stats */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="col-span-1 md:col-span-2 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-neon-blue/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-2">Welcome back, <span className="text-neon-blue">{user.username}</span></h2>
            <p className="text-slate-400">Ready to dominate the arena today?</p>
            
            <div className="flex gap-8 mt-6">
              <div className="text-center">
                <div className="text-sm text-slate-500 uppercase font-bold tracking-wider">Wins</div>
                <div className="text-2xl font-bold text-green-400">{user.wins}</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-slate-500 uppercase font-bold tracking-wider">Losses</div>
                <div className="text-2xl font-bold text-red-400">{user.losses}</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-slate-500 uppercase font-bold tracking-wider">Win Rate</div>
                <div className="text-2xl font-bold text-neon-purple">
                  {Math.round((user.wins / (user.wins + user.losses || 1)) * 100)}%
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Daily Contracts (Replaces AI News) */}
        <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700 flex flex-col h-full relative group">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold flex items-center gap-2 text-white">
              <Target className="w-5 h-5 text-neon-purple" /> Daily Contracts
            </h3>
            <span className="text-xs font-mono text-slate-500 bg-slate-900 px-2 py-1 rounded border border-slate-800">
                Reset: 04:20:00
            </span>
          </div>
          
          <div className="flex-1 space-y-4">
             {/* Quest 1 */}
             <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-700/50">
                <div className="flex justify-between items-center text-sm mb-2">
                   <span className="text-slate-300 flex items-center gap-2 font-medium">
                       <Crosshair className="w-4 h-4 text-red-400"/> Headshot Hunter
                   </span>
                   <span className="text-neon-purple font-mono font-bold text-xs">12/20</span>
                </div>
                <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                   <div className="h-full bg-neon-purple w-[60%] shadow-[0_0_8px_rgba(168,85,247,0.5)]"></div>
                </div>
             </div>

             {/* Quest 2 */}
             <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-700/50">
                <div className="flex justify-between items-center text-sm mb-2">
                   <span className="text-slate-300 flex items-center gap-2 font-medium">
                       <Trophy className="w-4 h-4 text-yellow-400"/> Tournament Victor
                   </span>
                   <span className="text-neon-blue font-mono font-bold text-xs">0/1</span>
                </div>
                <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                   <div className="h-full bg-slate-600 w-0"></div>
                </div>
             </div>

              {/* Reward Status */}
              <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                      <Gift className="w-4 h-4 text-neon-blue" />
                      <span>Daily XP: <span className="text-white font-bold">850</span></span>
                  </div>
                  <button className="text-xs bg-neon-blue/10 hover:bg-neon-blue text-neon-blue hover:text-white px-3 py-1.5 rounded transition-colors font-medium">
                      View All
                  </button>
              </div>
          </div>
        </div>
      </section>

      {/* NEW: My Active Events Section */}
      {myActiveTournaments.length > 0 && (
          <section>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <CalendarCheck className="w-5 h-5 text-neon-purple" /> My Active Events
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {myActiveTournaments.map(tour => {
                      const action = getTournamentAction(tour.id);
                      return (
                          <div key={tour.id} className="bg-slate-800 rounded-xl p-4 border border-slate-700 flex justify-between items-center group hover:border-neon-purple transition-all">
                              <div className="flex items-center gap-4">
                                  <div className="w-12 h-12 bg-slate-700 rounded-lg flex items-center justify-center font-bold text-slate-400 text-xs">
                                      LOGO
                                  </div>
                                  <div>
                                      <h4 className="font-bold text-white group-hover:text-neon-purple transition-colors">{tour.title}</h4>
                                      <div className="flex items-center gap-2 text-xs text-slate-400">
                                          <span className="bg-slate-900 px-1.5 py-0.5 rounded text-slate-300">{tour.game}</span>
                                          <span>•</span>
                                          <span>{action.subLabel}</span>
                                      </div>
                                  </div>
                              </div>
                              <button 
                                onClick={action.onClick}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm transition-all ${
                                    action.primary 
                                    ? 'bg-gradient-to-r from-neon-blue to-neon-purple text-white shadow-lg shadow-neon-blue/20 hover:opacity-90' 
                                    : 'bg-slate-700 text-white hover:bg-slate-600'
                                }`}
                              >
                                  {action.label} <action.icon className="w-4 h-4" />
                              </button>
                          </div>
                      );
                  })}
              </div>
          </section>
      )}

      {/* Upcoming Matches */}
      <section>
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-neon-blue" /> Upcoming Matches
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {upcomingMatches.length > 0 ? upcomingMatches.map(match => (
            <div key={match.id} className="bg-slate-800 rounded-xl p-4 border-l-4 border-neon-blue flex justify-between items-center hover:bg-slate-750 transition-colors">
              <div className="flex items-center gap-4">
                 <div className="text-center">
                    <div className="text-xs text-slate-400 mb-1">VS</div>
                    <Shield className="w-8 h-8 text-slate-500" />
                 </div>
                 <div>
                    <h4 className="font-bold text-white">{match.teamA.id === 't1' ? match.teamB.name : match.teamA.name}</h4>
                    <p className="text-sm text-slate-400">Round {match.round} • {new Date(match.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                 </div>
              </div>
              <button 
                onClick={() => onNavigate('match-room', match.id)}
                className="bg-neon-blue/10 text-neon-blue px-4 py-2 rounded-lg font-medium hover:bg-neon-blue hover:text-white transition-all"
              >
                Enter Lobby
              </button>
            </div>
          )) : (
             <div className="p-8 bg-slate-800 rounded-xl text-center text-slate-400">No upcoming matches. Rest easy, champion.</div>
          )}
        </div>
      </section>

      {/* Live Tournaments */}
      <section>
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-green-400" /> Featured Tournaments
        </h3>
        <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar">
          {liveTournaments.map(tour => (
            <div 
                key={tour.id} 
                onClick={() => onNavigate('tournament-detail', tour.id)}
                className="min-w-[300px] bg-slate-800 rounded-xl p-5 border border-slate-700 hover:border-neon-purple transition-all cursor-pointer group"
            >
              <div className="flex justify-between items-start mb-3">
                <span className="bg-slate-700 text-xs px-2 py-1 rounded text-slate-300">{tour.game}</span>
                <span className="text-green-400 font-bold">${tour.prizePool}</span>
              </div>
              <h4 className="font-bold text-lg mb-1 group-hover:text-neon-purple transition-colors">{tour.title}</h4>
              <p className="text-sm text-slate-400 mb-4 truncate">{tour.description}</p>
              <div className="flex justify-between items-center text-xs text-slate-500">
                 <span>{tour.registeredCount}/{tour.maxTeams} Teams</span>
                 <span>{tour.format}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
