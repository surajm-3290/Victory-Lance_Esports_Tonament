import React, { useState } from 'react';
import { Bell, Check, X } from 'lucide-react';
import { Notification } from '../types';

interface NotificationCenterProps {
  notifications: Notification[];
  onMarkRead: (id: string) => void;
  onClearAll: () => void;
}

const NotificationCenter: React.FC<NotificationCenterProps> = ({ notifications, onMarkRead, onClearAll }) => {
  const [isOpen, setIsOpen] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-slate-400 hover:text-white transition-colors"
      >
        <Bell className="w-6 h-6" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-3 h-3 bg-neon-purple rounded-full border border-slate-900"></span>
        )}
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
          ></div>
          <div className="absolute right-0 mt-2 w-80 md:w-96 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl z-50 overflow-hidden animate-fade-in">
             <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-950">
                <h3 className="font-bold text-white">Notifications</h3>
                {notifications.length > 0 && (
                  <button onClick={onClearAll} className="text-xs text-slate-400 hover:text-red-400">Clear All</button>
                )}
             </div>
             
             <div className="max-h-96 overflow-y-auto">
                {notifications.length === 0 ? (
                    <div className="p-8 text-center text-slate-500">
                        <Bell className="w-8 h-8 mx-auto mb-2 opacity-20" />
                        <p className="text-sm">No new notifications</p>
                    </div>
                ) : (
                    <div className="divide-y divide-slate-800">
                        {notifications.map(n => (
                            <div 
                                key={n.id} 
                                className={`p-4 hover:bg-slate-800/50 transition-colors ${!n.read ? 'bg-slate-800/20' : ''}`}
                            >
                                <div className="flex justify-between items-start gap-3">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            {!n.read && <span className="w-2 h-2 rounded-full bg-neon-blue"></span>}
                                            <h4 className={`text-sm font-bold ${!n.read ? 'text-white' : 'text-slate-400'}`}>{n.title}</h4>
                                        </div>
                                        <p className="text-xs text-slate-400 mb-2">{n.message}</p>
                                        <p className="text-[10px] text-slate-600">{new Date(n.timestamp).toLocaleTimeString()}</p>
                                    </div>
                                    {!n.read && (
                                        <button 
                                            onClick={() => onMarkRead(n.id)}
                                            className="text-slate-500 hover:text-green-500 p-1"
                                            title="Mark as read"
                                        >
                                            <Check className="w-4 h-4" />
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
             </div>
          </div>
        </>
      )}
    </div>
  );
};

export default NotificationCenter;
