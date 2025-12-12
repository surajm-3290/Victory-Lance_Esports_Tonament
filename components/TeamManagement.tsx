import React, { useState, useEffect } from 'react';
import { User, Team, PlayerRole } from '../types';
import { Users, Shield, Plus, Lock, Globe, Copy, LogOut, Search, UserPlus, Settings, Save, X } from 'lucide-react';

interface TeamManagementProps {
  currentUser: User;
  teams: Team[];
  onJoinTeam: (teamId: string, role: PlayerRole) => void;
  onLeaveTeam: () => void;
  onUpdateTeam: (teamId: string, updates: Partial<Team>) => void;
}

const ROLES: PlayerRole[] = ['IGL', 'Assaulter', 'Sniper', 'Support', 'Fragger', 'Flex'];

const RoleBadge: React.FC<{ role: PlayerRole }> = ({ role }) => {
  const colors: Record<PlayerRole, string> = {
    IGL: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
    Assaulter: 'bg-red-500/10 text-red-500 border-red-500/20',
    Sniper: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    Support: 'bg-green-500/10 text-green-500 border-green-500/20',
    Fragger: 'bg-orange-500/10 text-orange-500 border-orange-500/20',
    Flex: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
  };

  return (
    <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded border ${colors[role]}`}>
      {role}
    </span>
  );
};

const PublicTeamCard: React.FC<{ team: Team, myTeamId?: string, onJoin: (id: string, role: PlayerRole) => void }> = ({ team, myTeamId, onJoin }) => {
    const [role, setRole] = useState<PlayerRole>('Flex');

    return (
        <div className="bg-slate-800 rounded-xl p-5 border border-slate-700 hover:border-neon-blue transition-all group flex flex-col">
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                    <img src={team.logo} alt={team.name} className="w-12 h-12 rounded-lg bg-slate-700 object-cover" />
                    <div>
                        <h4 className="font-bold text-white group-hover:text-neon-blue transition-colors">{team.name}</h4>
                        <p className="text-xs text-slate-400">{team.members.length} Members</p>
                    </div>
                </div>
                <span className="bg-slate-900 text-xs px-2 py-1 rounded border border-slate-700">Recruiting</span>
            </div>
            
            <p className="text-sm text-slate-400 mb-4 flex-1 line-clamp-2">{team.description}</p>
            
            <div className="flex flex-wrap gap-2 mb-4">
                {team.members.slice(0, 3).map(m => (
                    <RoleBadge key={m.id} role={m.role} />
                ))}
                {team.members.length > 3 && <span className="text-xs text-slate-500 py-0.5">+ {team.members.length - 3}</span>}
            </div>

            {/* Role Selection for Join */}
            {!myTeamId && (
                <div className="mb-3 bg-slate-900/50 p-2 rounded-lg border border-slate-700/50">
                    <label className="text-[10px] uppercase font-bold text-slate-500 mb-2 block">Select Role</label>
                    <div className="flex flex-wrap gap-1.5">
                        {['IGL', 'Sniper', 'Assaulter', 'Support', 'Flex'].map((r) => (
                           <button 
                                key={r}
                                onClick={() => setRole(r as PlayerRole)}
                                className={`text-[10px] px-2 py-1 rounded border transition-colors ${role === r ? 'bg-neon-blue text-white border-neon-blue' : 'bg-slate-800 text-slate-400 border-slate-700 hover:border-slate-500'}`}
                           >
                               {r}
                           </button>
                        ))}
                    </div>
                </div>
            )}

            <button 
                disabled={!!myTeamId}
                onClick={() => onJoin(team.id, role)}
                className={`w-full py-2 rounded-lg font-bold text-sm transition-colors ${
                    myTeamId 
                    ? 'bg-slate-900 text-slate-500 cursor-not-allowed border border-slate-800' 
                    : 'bg-slate-700 hover:bg-neon-blue text-white'
                }`}
            >
                {myTeamId ? 'Already in Team' : 'Join Squad'}
            </button>
        </div>
    );
};

const TeamManagement: React.FC<TeamManagementProps> = ({ currentUser, teams, onJoinTeam, onLeaveTeam, onUpdateTeam }) => {
  const [activeView, setActiveView] = useState<'default' | 'create' | 'join' | 'edit'>('default');
  const [selectedRole, setSelectedRole] = useState<PlayerRole>('Flex');
  const [errorMsg, setErrorMsg] = useState('');
  
  // Create/Edit Form State
  const [formTeamName, setFormTeamName] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formIsPrivate, setFormIsPrivate] = useState(true);

  // Join Form State
  const [inviteCode, setInviteCode] = useState('');

  const myTeam = teams.find(t => t.id === currentUser.teamId);
  const publicTeams = teams.filter(t => t.privacy === 'public' && t.id !== myTeam?.id);
  const isLeader = myTeam?.members.find(m => m.id === currentUser.id)?.role === 'IGL';

  // Initialize edit form when opening edit view
  const handleOpenEdit = () => {
      if (myTeam) {
          setFormTeamName(myTeam.name);
          setFormDescription(myTeam.description || '');
          setFormIsPrivate(myTeam.privacy === 'private');
          setActiveView('edit');
      }
  };

  const handleSaveEdit = () => {
      if (!myTeam) return;
      onUpdateTeam(myTeam.id, {
          name: formTeamName,
          description: formDescription,
          privacy: formIsPrivate ? 'private' : 'public',
          // If switching to private and no code exists, generate one (mock logic)
          inviteCode: formIsPrivate && !myTeam.inviteCode ? 'NEW' + Math.floor(Math.random()*1000) : myTeam.inviteCode
      });
      setActiveView('default');
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
  };

  const handleJoinByCode = () => {
    setErrorMsg('');
    const team = teams.find(t => t.inviteCode === inviteCode.trim().toUpperCase());
    
    if (team) {
        onJoinTeam(team.id, selectedRole);
        setActiveView('default');
    } else {
        setErrorMsg('Invalid Invite Code. Please check and try again.');
    }
  };

  const renderForm = (mode: 'create' | 'edit') => (
    <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold flex items-center gap-2">
            {mode === 'create' ? <Plus className="w-5 h-5 text-neon-blue" /> : <Settings className="w-5 h-5 text-neon-blue" />}
            {mode === 'create' ? 'Create New Team' : 'Edit Team Details'}
        </h2>
        <button onClick={() => setActiveView('default')} className="text-sm text-slate-400 hover:text-white">Cancel</button>
      </div>

      <div className="space-y-4 max-w-lg">
         <div>
            <label className="block text-sm font-bold text-slate-300 mb-2">Team Name</label>
            <input 
                type="text" 
                value={formTeamName}
                onChange={(e) => setFormTeamName(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 focus:border-neon-blue focus:outline-none"
                placeholder="e.g. Delta Force"
            />
         </div>

         <div>
            <label className="block text-sm font-bold text-slate-300 mb-2">Description</label>
            <textarea 
                value={formDescription}
                onChange={(e) => setFormDescription(e.target.value)}
                rows={3}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 focus:border-neon-blue focus:outline-none"
                placeholder="Tell us about your squad..."
            />
         </div>

         <div>
             <label className="block text-sm font-bold text-slate-300 mb-2">Team Privacy</label>
             <div className="flex gap-4">
                 <button 
                    onClick={() => setFormIsPrivate(false)}
                    className={`flex-1 p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${!formIsPrivate ? 'bg-neon-blue/10 border-neon-blue text-white' : 'bg-slate-900 border-slate-700 text-slate-400'}`}
                 >
                     <Globe className="w-6 h-6" />
                     <span className="font-bold text-sm">Public</span>
                     <span className="text-xs text-center opacity-70">Listed in Discovery. Anyone can join.</span>
                 </button>
                 <button 
                    onClick={() => setFormIsPrivate(true)}
                    className={`flex-1 p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${formIsPrivate ? 'bg-neon-purple/10 border-neon-purple text-white' : 'bg-slate-900 border-slate-700 text-slate-400'}`}
                 >
                     <Lock className="w-6 h-6" />
                     <span className="font-bold text-sm">Private</span>
                     <span className="text-xs text-center opacity-70">Hidden. Invite via Code only.</span>
                 </button>
             </div>
         </div>

         {mode === 'create' && (
             <div>
                 <label className="block text-sm font-bold text-slate-300 mb-2">Your Role</label>
                 <div className="grid grid-cols-3 gap-2">
                     {ROLES.map(role => (
                         <button
                            key={role}
                            onClick={() => setSelectedRole(role)}
                            className={`text-xs font-bold py-2 rounded-lg border transition-all ${selectedRole === role ? 'bg-slate-700 border-slate-500 text-white' : 'bg-slate-900 border-slate-800 text-slate-500 hover:border-slate-600'}`}
                         >
                             {role}
                         </button>
                     ))}
                 </div>
             </div>
         )}

         {mode === 'create' ? (
             <button className="w-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold py-3 rounded-xl mt-4">
                 Create Team
             </button>
         ) : (
             <button 
                onClick={handleSaveEdit}
                className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-3 rounded-xl mt-4 flex items-center justify-center gap-2"
             >
                 <Save className="w-4 h-4" /> Save Changes
             </button>
         )}
      </div>
    </div>
  );

  const renderJoinTeam = () => (
     <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 animate-fade-in">
       <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-neon-purple" /> Join via Code
        </h2>
        <button onClick={() => { setActiveView('default'); setErrorMsg(''); }} className="text-sm text-slate-400 hover:text-white">Cancel</button>
      </div>
      
      <div className="space-y-4 max-w-lg">
         <div>
            <label className="block text-sm font-bold text-slate-300 mb-2">Enter Invite Code</label>
            <input 
                type="text" 
                value={inviteCode}
                onChange={(e) => setInviteCode(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-center tracking-[0.5em] text-xl font-mono uppercase focus:border-neon-purple focus:outline-none"
                placeholder="XXXXXX"
                maxLength={6}
            />
            {errorMsg && <p className="text-red-400 text-xs mt-2">{errorMsg}</p>}
         </div>

         <div>
             <label className="block text-sm font-bold text-slate-300 mb-2">Select Your Role</label>
             <div className="grid grid-cols-3 gap-2">
                 {ROLES.map(role => (
                     <button
                        key={role}
                        onClick={() => setSelectedRole(role)}
                        className={`text-xs font-bold py-2 rounded-lg border transition-all ${selectedRole === role ? 'bg-slate-700 border-slate-500 text-white' : 'bg-slate-900 border-slate-800 text-slate-500 hover:border-slate-600'}`}
                     >
                         {role}
                     </button>
                 ))}
             </div>
         </div>

         <button 
            onClick={handleJoinByCode}
            disabled={!inviteCode}
            className="w-full bg-slate-700 hover:bg-neon-purple text-white font-bold py-3 rounded-xl mt-4 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
         >
             Join Team
         </button>
      </div>
     </div>
  );

  return (
    <div className="space-y-8 animate-fade-in">
        
        {/* TOP SECTION: MY STATUS */}
        <section>
            {activeView === 'create' ? renderForm('create') : 
             activeView === 'edit' ? renderForm('edit') :
             activeView === 'join' ? renderJoinTeam() : 
             myTeam ? (
                // My Team Dashboard
                <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-neon-blue/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                    
                    <div className="relative z-10">
                        <div className="flex flex-col md:flex-row justify-between items-start gap-6 border-b border-slate-700/50 pb-6 mb-6">
                            <div className="flex items-center gap-6">
                                <div className="w-24 h-24 bg-slate-700 rounded-2xl flex items-center justify-center overflow-hidden border-2 border-slate-600 shadow-xl relative group">
                                    <img src={myTeam.logo} alt={myTeam.name} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-3 mb-1">
                                        <h1 className="text-3xl font-bold text-white">{myTeam.name}</h1>
                                        {myTeam.privacy === 'private' ? (
                                            <span className="bg-slate-700 text-slate-400 text-[10px] uppercase font-bold px-2 py-1 rounded-full flex items-center gap-1">
                                                <Lock className="w-3 h-3" /> Private
                                            </span>
                                        ) : (
                                            <span className="bg-neon-blue/10 text-neon-blue text-[10px] uppercase font-bold px-2 py-1 rounded-full flex items-center gap-1">
                                                <Globe className="w-3 h-3" /> Public
                                            </span>
                                        )}
                                        {isLeader && (
                                            <button 
                                                onClick={handleOpenEdit}
                                                className="ml-2 p-1.5 bg-slate-700 hover:bg-neon-blue rounded-lg text-slate-300 hover:text-white transition-colors"
                                                title="Edit Team Details"
                                            >
                                                <Settings className="w-4 h-4" />
                                            </button>
                                        )}
                                    </div>
                                    <p className="text-slate-400 text-sm max-w-md">{myTeam.description}</p>
                                </div>
                            </div>

                            <div className="flex flex-col items-end gap-2">
                                {myTeam.privacy === 'private' && myTeam.inviteCode && (
                                    <div className="bg-slate-950 rounded-lg p-3 border border-slate-800 flex items-center gap-3">
                                        <div className="text-right">
                                            <p className="text-[10px] text-slate-500 uppercase font-bold">Invite Code</p>
                                            <p className="text-xl font-mono font-bold text-neon-purple tracking-widest">{myTeam.inviteCode}</p>
                                        </div>
                                        <button 
                                            onClick={() => handleCopyCode(myTeam.inviteCode!)}
                                            className="p-2 hover:bg-slate-800 rounded-md transition-colors text-slate-400"
                                            title="Copy Code"
                                        >
                                            <Copy className="w-4 h-4" />
                                        </button>
                                    </div>
                                )}
                                <button 
                                    onClick={onLeaveTeam}
                                    className="text-red-400 text-sm hover:underline flex items-center gap-1 mt-2"
                                >
                                    <LogOut className="w-3 h-3" /> Leave Team
                                </button>
                            </div>
                        </div>

                        {/* Members List */}
                        <div>
                            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Active Roster</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {myTeam.members.map(member => (
                                    <div 
                                        key={member.id} 
                                        className={`bg-slate-800/50 border border-slate-700 rounded-xl p-3 flex items-center gap-3 hover:bg-slate-800 transition-all duration-500 animate-[fade-in_0.6s_ease-out] ${member.id === currentUser.id ? 'ring-1 ring-neon-blue/50 shadow-[0_0_15px_rgba(59,130,246,0.15)]' : ''}`}
                                    >
                                        <img src={member.avatar} alt={member.username} className="w-10 h-10 rounded-full bg-slate-700" />
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2">
                                                <span className="font-bold text-white">{member.username}</span>
                                                {member.id === currentUser.id && <span className="text-[10px] bg-slate-700 px-1 rounded text-slate-400">(You)</span>}
                                            </div>
                                            <div className="flex mt-1">
                                                <RoleBadge role={member.role} />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
             ) : (
                 // No Team State
                 <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700 text-center">
                     <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-700">
                         <Shield className="w-8 h-8 text-slate-500" />
                     </div>
                     <h2 className="text-2xl font-bold text-white mb-2">You are not in a team</h2>
                     <p className="text-slate-400 mb-8 max-w-md mx-auto">Join a squad to compete in tournaments, track stats together, and climb the leaderboards.</p>
                     
                     <div className="flex flex-col sm:flex-row justify-center gap-4">
                         <button 
                            onClick={() => {
                                setFormTeamName(''); 
                                setFormDescription(''); 
                                setFormIsPrivate(true);
                                setActiveView('create');
                            }}
                            className="bg-gradient-to-r from-neon-blue to-blue-600 hover:shadow-lg hover:shadow-neon-blue/25 text-white px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
                         >
                             <Plus className="w-5 h-5" /> Create a Team
                         </button>
                         <button 
                            onClick={() => setActiveView('join')}
                            className="bg-slate-700 hover:bg-slate-600 text-white px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
                         >
                             <UserPlus className="w-5 h-5" /> Join via Code
                         </button>
                     </div>
                 </div>
             )}
        </section>

        {/* BOTTOM SECTION: PUBLIC DISCOVERY */}
        <section>
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold flex items-center gap-2">
                    <Globe className="w-5 h-5 text-neon-blue" /> Public Teams
                </h3>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                        type="text" 
                        placeholder="Find a team..." 
                        className="bg-slate-800 border border-slate-700 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-neon-blue w-64"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {publicTeams.map(team => (
                    <PublicTeamCard 
                        key={team.id} 
                        team={team} 
                        myTeamId={myTeam?.id} 
                        onJoin={onJoinTeam} 
                    />
                ))}
                {publicTeams.length === 0 && (
                    <div className="col-span-full text-center py-12 text-slate-500">
                        No public teams available at the moment.
                    </div>
                )}
            </div>
        </section>
    </div>
  );
};

export default TeamManagement;
