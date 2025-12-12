import React, { useState } from 'react';
import { Tournament } from '../types';
import { Search, Filter, Calendar } from 'lucide-react';

interface TournamentListProps {
  tournaments: Tournament[];
  onSelectTournament: (id: string) => void;
}

const TournamentList: React.FC<TournamentListProps> = ({ tournaments, onSelectTournament }) => {
  const [filterGame, setFilterGame] = useState<string>('All');
  const [filterFormat, setFilterFormat] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTournaments = tournaments.filter(t => {
    const matchesGame = filterGame === 'All' || t.game === filterGame;
    const matchesFormat = filterFormat === 'All' || t.format === filterFormat;
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesGame && matchesFormat && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-2xl font-bold">Browse Tournaments</h2>
        
        {/* Search Bar */}
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search tournaments..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-neon-blue"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 bg-slate-800/50 p-4 rounded-xl border border-slate-700">
        <div className="flex items-center gap-2 text-slate-400 mr-4">
          <Filter className="w-4 h-4" />
          <span className="text-sm font-medium">Filters:</span>
        </div>
        
        <select 
            className="bg-slate-900 border border-slate-700 rounded px-3 py-1 text-sm focus:outline-none focus:border-neon-blue"
            value={filterGame}
            onChange={(e) => setFilterGame(e.target.value)}
        >
          <option value="All">All Games</option>
          <option value="BGMI">BGMI</option>
          <option value="Free Fire MAX">Free Fire MAX</option>
          <option value="Valorant">Valorant</option>
          <option value="CS2">CS2</option>
          <option value="Call of Duty: Mobile">CoD Mobile</option>
          <option value="Ludo King">Ludo King</option>
          <option value="FIFA 25">FIFA 25</option>
          <option value="League of Legends">League of Legends</option>
        </select>

        <select 
            className="bg-slate-900 border border-slate-700 rounded px-3 py-1 text-sm focus:outline-none focus:border-neon-blue"
            value={filterFormat}
            onChange={(e) => setFilterFormat(e.target.value)}
        >
            <option value="All">All Formats</option>
            <option value="Battle Royale">Battle Royale</option>
            <option value="5v5">5v5</option>
            <option value="4v4">4v4</option>
            <option value="1v1">1v1</option>
        </select>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTournaments.map(tour => (
          <div 
            key={tour.id} 
            className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 hover:border-neon-blue transition-all group flex flex-col"
          >
            <div className="h-32 bg-slate-700 relative">
               {/* Placeholder Banner */}
               <img 
                 src={`https://picsum.photos/seed/${tour.id}/400/200`} 
                 alt={tour.title} 
                 className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
               />
               <div className="absolute top-2 right-2 bg-black/60 backdrop-blur px-2 py-1 rounded text-xs font-bold text-white">
                 {tour.game}
               </div>
            </div>
            
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg group-hover:text-neon-blue transition-colors line-clamp-1">{tour.title}</h3>
              </div>
              
              <div className="space-y-2 mb-6 flex-1">
                 <div className="flex items-center gap-2 text-sm text-slate-400">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(tour.startDate).toLocaleDateString()}</span>
                 </div>
                 <div className="flex justify-between text-sm text-slate-400 mt-2">
                   <span>Entry: <span className="text-white font-medium">{tour.entryFee === 0 ? 'Free' : `$${tour.entryFee}`}</span></span>
                   <span>Prize: <span className="text-green-400 font-medium">${tour.prizePool}</span></span>
                 </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-700">
                 <div className="text-xs text-slate-500">
                    {tour.registeredCount}/{tour.maxTeams} Registered
                 </div>
                 <button 
                    onClick={() => onSelectTournament(tour.id)}
                    className="bg-slate-700 hover:bg-neon-blue text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                 >
                    View Details
                 </button>
              </div>
            </div>
          </div>
        ))}
        {filteredTournaments.length === 0 && (
            <div className="col-span-full text-center py-12 text-slate-500">
                No tournaments found matching your filters.
            </div>
        )}
      </div>
    </div>
  );
};

export default TournamentList;
