import { User, Tournament, Team, Match, Transaction, Post } from './types';

export const currentUser: User = {
  id: 'u1',
  username: 'ShadowSlayer',
  email: 'player@victorylane.gg',
  avatar: 'https://picsum.photos/100/100',
  wins: 42,
  losses: 18,
  balance: 150.00,
  // teamId: 't1', // Commented out to start as free agent for testing
  badges: ['Early Adopter', 'Tournament Winner', 'Sharpshooter'],
  notifications: [
    {
      id: 'n1',
      userId: 'u1',
      type: 'system',
      title: 'Welcome to VictoryLane',
      message: 'Get started by joining a team or browsing tournaments.',
      read: false,
      timestamp: new Date().toISOString()
    }
  ]
};

export const teams: Team[] = [
  { 
    id: 't1', 
    name: 'Neon Phantoms', 
    logo: 'https://picsum.photos/50/50?random=1', 
    privacy: 'private',
    inviteCode: 'NPH782',
    description: 'Elite competitive squad focusing on tactical shooters.',
    members: [
      { id: 'u1', username: 'ShadowSlayer', avatar: 'https://picsum.photos/100/100', role: 'IGL' },
      { id: 'u2', username: 'ViperStrike', avatar: 'https://picsum.photos/50/50?random=20', role: 'Sniper' },
      { id: 'u3', username: 'GhostRecon', avatar: 'https://picsum.photos/50/50?random=21', role: 'Assaulter' },
      { id: 'u4', username: 'MedicOne', avatar: 'https://picsum.photos/50/50?random=22', role: 'Support' },
      { id: 'u5', username: 'FlankMaster', avatar: 'https://picsum.photos/50/50?random=23', role: 'Flex' }
    ] 
  },
  { 
    id: 't2', 
    name: 'Cyber Wolves', 
    logo: 'https://picsum.photos/50/50?random=2',
    privacy: 'public',
    description: 'Open for all casual players. Join us for weekend fun!',
    members: [
      { id: 'u6', username: 'AlphaWolf', avatar: 'https://picsum.photos/50/50?random=24', role: 'IGL' },
      { id: 'u7', username: 'BetaRunner', avatar: 'https://picsum.photos/50/50?random=25', role: 'Fragger' }
    ] 
  },
  { 
    id: 't3', 
    name: 'Void Walkers', 
    logo: 'https://picsum.photos/50/50?random=3', 
    privacy: 'public',
    description: 'Looking for aggressive players for upcoming BGMI tournaments.',
    members: [
      { id: 'u8', username: 'DarkMatter', avatar: 'https://picsum.photos/50/50?random=26', role: 'Assaulter' },
      { id: 'u9', username: 'Nebula', avatar: 'https://picsum.photos/50/50?random=27', role: 'Sniper' }
    ] 
  },
  { 
    id: 't4', 
    name: 'Solar Flares', 
    logo: 'https://picsum.photos/50/50?random=4', 
    privacy: 'private',
    inviteCode: 'SOL999',
    description: 'Invite only. Professional team.',
    members: [
       { id: 'u10', username: 'SunKing', avatar: 'https://picsum.photos/50/50?random=28', role: 'IGL' }
    ] 
  },
];

const generateMatches = (tournamentId: string): Match[][] => {
  const semiFinals: Match[] = [
    {
      id: 'm1',
      tournamentId,
      round: 1,
      teamA: teams[0],
      teamB: teams[1],
      scoreA: 13,
      scoreB: 10,
      startTime: '2023-11-15T18:00:00Z',
      status: 'completed'
    },
    {
      id: 'm2',
      tournamentId,
      round: 1,
      teamA: teams[2],
      teamB: teams[3],
      scoreA: null,
      scoreB: null,
      startTime: '2023-11-15T19:00:00Z',
      status: 'scheduled'
    }
  ];
  
  const finals: Match[] = [
    {
      id: 'm3',
      tournamentId,
      round: 2,
      teamA: teams[0],
      teamB: { id: 'tbd', name: 'TBD', logo: '', members: [] } as any, // Simple cast for mock
      scoreA: null,
      scoreB: null,
      startTime: '2023-11-16T20:00:00Z',
      status: 'scheduled'
    }
  ];

  return [semiFinals, finals];
};

export const tournaments: Tournament[] = [
  {
    id: 'tour1',
    title: 'BGMI Pro Scrims Season 5',
    game: 'BGMI',
    format: 'Battle Royale',
    entryFee: 10,
    prizePool: 5000,
    startDate: '2023-11-20T18:00:00Z',
    registeredCount: 22,
    maxTeams: 25,
    status: 'upcoming',
    description: 'The ultimate Battlegrounds Mobile India showdown. Erangel only.',
    rules: ['Mobile only', 'No Emulators', 'Standard competitive settings'],
    rounds: generateMatches('tour1')
  },
  {
    id: 'tour2',
    title: 'Free Fire MAX Booyah Cup',
    game: 'Free Fire MAX',
    format: 'Battle Royale',
    entryFee: 0,
    prizePool: 1000,
    startDate: '2023-11-22T20:00:00Z',
    registeredCount: 45,
    maxTeams: 50,
    status: 'upcoming',
    description: 'Free entry Free Fire tournament for amateur squads. Fast-paced action.',
    rules: ['Bermuda Map', 'Squad mode'],
    rounds: generateMatches('tour2')
  },
  {
    id: 'tour3',
    title: 'Ludo King Sunday Bash',
    game: 'Ludo King',
    format: '1v1',
    entryFee: 2,
    prizePool: 200,
    startDate: '2023-11-19T14:00:00Z',
    registeredCount: 110,
    maxTeams: 128,
    status: 'ongoing',
    description: 'Casual Sunday Ludo tournament. Quick mode enabled.',
    rules: ['Quick Mode', '1v1 Classic'],
    rounds: generateMatches('tour3')
  },
  {
    id: 'tour4',
    title: 'Valorant Spike Rush',
    game: 'Valorant',
    format: '5v5',
    entryFee: 25,
    prizePool: 10000,
    startDate: '2023-12-01T12:00:00Z',
    registeredCount: 8,
    maxTeams: 16,
    status: 'upcoming',
    description: 'High stakes Valorant tournament. Mumbai Server.',
    rules: ['Draft mode', 'Map Veto'],
    rounds: generateMatches('tour4')
  },
  {
    id: 'tour5',
    title: 'CoD Mobile: Frontline',
    game: 'Call of Duty: Mobile',
    format: '5v5',
    entryFee: 5,
    prizePool: 500,
    startDate: '2023-11-18T23:00:00Z',
    registeredCount: 12,
    maxTeams: 16,
    status: 'upcoming',
    description: 'Tactical 5v5 FPS action on mobile.',
    rules: ['Multiplayer Mode', 'Search & Destroy'],
    rounds: generateMatches('tour5')
  }
];

export const userMatches: Match[] = [
    {
      id: 'm1',
      tournamentId: 'tour1',
      round: 1,
      teamA: teams[0],
      teamB: teams[1],
      scoreA: 13,
      scoreB: 10,
      startTime: '2023-11-15T18:00:00Z',
      status: 'completed'
    },
    {
      id: 'm3',
      tournamentId: 'tour1',
      round: 2,
      teamA: teams[0], 
      teamB: { id: 'tbd', name: 'TBD', logo: '', members: [] } as any,
      scoreA: null,
      scoreB: null,
      startTime: '2023-11-16T20:00:00Z',
      status: 'scheduled'
    }
];

export const mockTransactions: Transaction[] = [
    { id: 'tx1', type: 'payout', amount: 500, date: '2023-11-15', status: 'completed', description: 'Prize: BGMI Pro Scrims 1st Place' },
    { id: 'tx2', type: 'entry_fee', amount: -10, date: '2023-11-14', status: 'completed', description: 'Entry: BGMI Pro Scrims' },
    { id: 'tx3', type: 'deposit', amount: 50, date: '2023-11-10', status: 'completed', description: 'UPI Deposit' },
    { id: 'tx4', type: 'withdrawal', amount: -200, date: '2023-11-16', status: 'pending', description: 'Withdrawal to Bank Account' },
];

export const mockPosts: Post[] = [
    { id: 'p1', author: 'VictoryLane Official', avatar: 'https://picsum.photos/50/50?random=10', content: '🏆 Congratulations to Team Spirit for winning the Major! Check out the highlights below.', likes: 1240, comments: 85, timestamp: '2h ago', image: 'https://picsum.photos/600/300?random=1' },
    { id: 'p2', author: 'ProGamer_XYZ', avatar: 'https://picsum.photos/50/50?random=11', content: 'Streaming the semi-finals now! Come hang out.', likes: 450, comments: 20, timestamp: '4h ago', isLive: true },
    { id: 'p3', author: 'EsportsNews', avatar: 'https://picsum.photos/50/50?random=12', content: 'New patch notes for Valorant just dropped. Major changes to agent balancing.', likes: 890, comments: 112, timestamp: '6h ago' },
];
