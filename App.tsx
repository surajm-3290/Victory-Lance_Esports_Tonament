import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import TournamentList from './components/TournamentList';
import TournamentDetail from './components/TournamentDetail';
import MatchRoom from './components/MatchRoom';
import AIChatbot from './components/AIChatbot';
import LoginScreen from './components/LoginScreen';
import Wallet from './components/Wallet';
import Profile from './components/Profile';
import Community from './components/Community';
import CreateTournament from './components/CreateTournament';
import TeamManagement from './components/TeamManagement';
import { currentUser, tournaments, userMatches, mockTransactions, mockPosts, teams } from './mockData';
import { ViewState, PlayerRole, User, Team, Notification } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>({ type: 'login' });
  const [registeredTournaments, setRegisteredTournaments] = useState<Set<string>>(new Set(['tour1']));
  const [user, setUser] = useState<User>(currentUser);
  const [appTeams, setAppTeams] = useState<Team[]>(teams);

  const handleNavigate = (type: string, id?: string) => {
    switch(type) {
        case 'tournament-detail':
            if(id) setCurrentView({ type: 'tournament-detail', id });
            break;
        case 'match-room':
            if(id) setCurrentView({ type: 'match-room', id });
            break;
        default:
            setCurrentView({ type: type as any });
    }
  };

  const handleJoinTournament = (id: string) => {
    setRegisteredTournaments(prev => new Set(prev).add(id));
  };

  const addNotification = (title: string, message: string, type: 'info' | 'success' | 'warning' | 'error' | 'system' = 'system') => {
      const newNotification: Notification = {
          id: Date.now().toString(),
          userId: user.id,
          type: type as any,
          title,
          message,
          read: false,
          timestamp: new Date().toISOString()
      };
      setUser(prev => ({ ...prev, notifications: [newNotification, ...prev.notifications] }));
  };

  const markNotificationRead = (id: string) => {
      setUser(prev => ({
          ...prev,
          notifications: prev.notifications.map(n => n.id === id ? { ...n, read: true } : n)
      }));
  };

  const clearAllNotifications = () => {
      setUser(prev => ({ ...prev, notifications: [] }));
  };

  const handleJoinTeam = (teamId: string, role: PlayerRole) => {
    const targetTeam = appTeams.find(t => t.id === teamId);
    if (!targetTeam) return;

    // 1. Update User
    const updatedUser = { ...user, teamId: teamId };
    setUser(updatedUser);

    // 2. Update Teams
    setAppTeams(prevTeams => prevTeams.map(team => {
      if (team.id === teamId) {
        return {
          ...team,
          members: [
            ...team.members,
            {
              id: user.id,
              username: user.username,
              avatar: user.avatar,
              role: role
            }
          ]
        };
      }
      return team;
    }));

    // 3. Notification Logic
    addNotification('Team Joined', `You have successfully joined ${targetTeam.name} as ${role}.`, 'success');

    if (targetTeam.privacy === 'private') {
        // Trigger notification to team leader logic (Simulation)
        // Assuming first member is leader
        const leader = targetTeam.members[0];
        console.log(`[SIMULATION] Notification sent to Leader (${leader.username}): "User ${user.username} has joined your private team ${targetTeam.name} via invite code."`);
        
        // Add a visible system notification to the current user to confirm this happened
        setTimeout(() => {
            addNotification('Team Leader Notified', `Team leader ${leader.username} has been notified of your arrival.`, 'system');
        }, 1000);
    }
  };

  const handleLeaveTeam = () => {
    if (!user.teamId) return;
    const tId = user.teamId;
    const teamName = appTeams.find(t => t.id === tId)?.name;
    
    // Update User
    setUser({...user, teamId: undefined});
    
    // Update Team (remove member)
    setAppTeams(prev => prev.map(t => {
        if (t.id === tId) {
            return {
                ...t,
                members: t.members.filter(m => m.id !== user.id)
            };
        }
        return t;
    }));

    addNotification('Left Team', `You have left ${teamName || 'your team'}.`, 'info');
  };

  const handleUpdateTeam = (teamId: string, updates: Partial<Team>) => {
      setAppTeams(prev => prev.map(t => t.id === teamId ? { ...t, ...updates } : t));
      addNotification('Team Updated', 'Your team details have been updated successfully.', 'success');
  };

  if (currentView.type === 'login') {
    return <LoginScreen onLogin={() => setCurrentView({ type: 'dashboard' })} />;
  }

  const renderContent = () => {
    switch (currentView.type) {
      case 'dashboard':
        return (
          <Dashboard 
            user={user} 
            upcomingMatches={userMatches} 
            liveTournaments={tournaments.filter(t => t.status !== 'completed')}
            registeredTournamentIds={registeredTournaments}
            onNavigate={handleNavigate}
          />
        );
      case 'tournaments':
        return (
          <TournamentList 
            tournaments={tournaments} 
            onSelectTournament={(id) => setCurrentView({ type: 'tournament-detail', id })} 
          />
        );
      case 'create-tournament':
         return (
             <CreateTournament onCancel={() => setCurrentView({ type: 'tournaments' })} />
         );
      case 'tournament-detail': {
        const tour = tournaments.find(t => t.id === currentView.id);
        if (!tour) return <div>Tournament not found</div>;
        return (
          <TournamentDetail 
            tournament={tour} 
            onJoin={() => handleJoinTournament(tour.id)}
            isRegistered={registeredTournaments.has(tour.id)}
          />
        );
      }
      case 'match-room': {
        const match = userMatches.find(m => m.id === currentView.id) || tournaments[0].rounds[0][0]; 
        if (!match) return <div>Match not found</div>;
        return (
          <MatchRoom 
            match={match} 
            currentUserTeamId={user.teamId}
            onNavigateBack={() => setCurrentView({ type: 'dashboard' })}
          />
        );
      }
      case 'wallet':
        return <Wallet user={user} transactions={mockTransactions} />;
      case 'profile':
        return <Profile user={user} />;
      case 'community':
        return <Community posts={mockPosts} />;
      case 'team':
        return (
            <TeamManagement 
                currentUser={user} 
                teams={appTeams} 
                onJoinTeam={handleJoinTeam} 
                onLeaveTeam={handleLeaveTeam}
                onUpdateTeam={handleUpdateTeam}
            />
        );
      default:
        return <div>404 Not Found</div>;
    }
  };

  return (
    <Layout 
        currentView={currentView} 
        onChangeView={setCurrentView}
        user={user}
        notifications={user.notifications}
        onMarkRead={markNotificationRead}
        onClearAllNotifications={clearAllNotifications}
    >
      {renderContent()}
      <AIChatbot />
    </Layout>
  );
};

export default App;
