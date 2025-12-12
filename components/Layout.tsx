import React from 'react';
import { LayoutDashboard, Trophy, Users, Wallet, User as UserIcon, LogOut, Menu, X, PlusCircle, Radio, Search } from 'lucide-react';
import { ViewState, Notification, User } from '../types';
import NotificationCenter from './NotificationCenter';

interface LayoutProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  children: React.ReactNode;
  user?: User; // Optional initially as it might be loading
  notifications?: Notification[];
  onMarkRead?: (id: string) => void;
  onClearAllNotifications?: () => void;
}

const Layout: React.FC<LayoutProps> = ({ 
    currentView, 
    onChangeView, 
    children, 
    user, 
    notifications = [], 
    onMarkRead = () => {}, 
    onClearAllNotifications = () => {} 
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tournaments', label: 'Browse', icon: Trophy },
    { id: 'community', label: 'Community', icon: Radio },
    { id: 'team', label: 'My Team', icon: Users },
    { id: 'wallet', label: 'Wallet', icon: Wallet },
    { id: 'profile', label: 'Profile', icon: UserIcon },
  ];

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex font-sans">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 w-full bg-slate-950/90 backdrop-blur-md z-50 p-4 flex justify-between items-center border-b border-slate-800">
        <h1 className="text-xl font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">VictoryLane</h1>
        <div className="flex items-center gap-3">
             <NotificationCenter 
                notifications={notifications} 
                onMarkRead={onMarkRead} 
                onClearAll={onClearAllNotifications}
             />
             <button onClick={toggleSidebar} className="p-2">
                {isSidebarOpen ? <X /> : <Menu />}
             </button>
        </div>
      </div>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-slate-950 border-r border-slate-800 transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:relative lg:translate-x-0 flex flex-col
      `}>
        <div className="p-6 hidden lg:block">
           <h1 className="text-2xl font-black italic tracking-tighter bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent cursor-pointer"
               onClick={() => onChangeView({type: 'dashboard'})}>
             VICTORY LANE
           </h1>
        </div>

        <div className="px-4 mb-2">
            <button 
                onClick={() => { onChangeView({type: 'create-tournament'}); setIsSidebarOpen(false); }}
                className="w-full bg-gradient-to-r from-neon-blue to-neon-purple text-white py-2 rounded-lg font-bold flex items-center justify-center gap-2 shadow-lg shadow-neon-blue/20 hover:opacity-90 transition-opacity"
            >
                <PlusCircle className="w-4 h-4" /> Create Event
            </button>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-2 mt-12 lg:mt-0">
          {navItems.map((item) => {
            const isActive = currentView.type === item.id || (item.id === 'tournaments' && currentView.type.startsWith('tournament'));
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onChangeView({ type: item.id as any });
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group
                  ${isActive 
                    ? 'bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 text-white border-l-4 border-neon-blue' 
                    : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                  }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-neon-blue' : 'group-hover:text-neon-purple transition-colors'}`} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div 
             onClick={() => onChangeView({ type: 'login' })}
             className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-red-400 cursor-pointer transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 w-full overflow-x-hidden pt-16 lg:pt-0">
        {/* Desktop Header */}
        <header className="hidden lg:flex justify-between items-center px-8 py-4 bg-slate-900 border-b border-slate-800 sticky top-0 z-30">
             <div className="flex-1 max-w-xl">
                 <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="text" placeholder="Search tournaments, teams, players..." className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-neon-blue transition-colors" />
                 </div>
             </div>
             <div className="flex items-center gap-4">
                 <NotificationCenter 
                    notifications={notifications} 
                    onMarkRead={onMarkRead} 
                    onClearAll={onClearAllNotifications}
                 />
                 <div className="w-px h-8 bg-slate-800"></div>
                 {user && (
                     <div 
                        className="flex items-center gap-3 cursor-pointer hover:bg-slate-800 p-2 rounded-lg transition-colors"
                        onClick={() => onChangeView({type: 'profile'})}
                     >
                        <div className="text-right hidden md:block">
                            <p className="text-sm font-bold text-white leading-none">{user.username}</p>
                            <p className="text-xs text-slate-400 mt-1">Lvl 42</p>
                        </div>
                        <img src={user.avatar} alt={user.username} className="w-10 h-10 rounded-full border border-slate-700" />
                     </div>
                 )}
             </div>
        </header>

        <div className="container mx-auto p-4 lg:p-8 max-w-7xl">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
