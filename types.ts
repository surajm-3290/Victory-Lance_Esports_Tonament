export interface Notification {
  id: string;
  userId: string;
  type: 'team_invite' | 'match_alert' | 'system' | 'team_join';
  title: string;
  message: string;
  read: boolean;
  timestamp: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  avatar: string;
  wins: number;
  losses: number;
  balance: number;
  teamId?: string;
  badges: string[];
  notifications: Notification[];
}

export type PlayerRole = 'IGL' | 'Assaulter' | 'Sniper' | 'Support' | 'Fragger' | 'Flex';

export interface TeamMember {
  id: string;
  username: string;
  avatar: string;
  role: PlayerRole;
}

export interface Team {
  id: string;
  name: string;
  logo: string;
  description?: string;
  privacy: 'public' | 'private';
  inviteCode?: string; // Only for private teams
  members: TeamMember[];
}

export interface Match {
  id: string;
  tournamentId: string;
  round: number;
  teamA: Team;
  teamB: Team;
  scoreA: number | null;
  scoreB: number | null;
  startTime: string;
  status: 'scheduled' | 'live' | 'completed' | 'disputed';
}

export interface Tournament {
  id: string;
  title: string;
  game: 'Valorant' | 'CS2' | 'BGMI' | 'Free Fire MAX' | 'Call of Duty: Mobile' | 'Ludo King' | 'Clash Royale' | 'League of Legends' | 'Dota 2' | 'FIFA 25' | 'Rocket League' | 'Minecraft' | 'Genshin Impact' | 'GTA V' | 'Among Us';
  format: '1v1' | '5v5' | '4v4' | 'Battle Royale';
  entryFee: number;
  prizePool: number;
  startDate: string;
  registeredCount: number;
  maxTeams: number;
  status: 'upcoming' | 'ongoing' | 'completed';
  description: string;
  rules: string[];
  rounds: Match[][];
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'payout' | 'entry_fee';
  amount: number;
  date: string;
  status: 'completed' | 'pending';
  description: string;
}

export interface Post {
  id: string;
  author: string;
  avatar: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  timestamp: string;
  isLive?: boolean;
}

export type ViewState = 
  | { type: 'login' }
  | { type: 'dashboard' }
  | { type: 'tournaments' }
  | { type: 'tournament-detail'; id: string }
  | { type: 'create-tournament' }
  | { type: 'match-room'; id: string }
  | { type: 'wallet' }
  | { type: 'profile' }
  | { type: 'community' }
  | { type: 'team' };
