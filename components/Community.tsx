import React from 'react';
import { Post } from '../types';
import { Heart, MessageCircle, Share, Radio, PlayCircle } from 'lucide-react';

interface CommunityProps {
  posts: Post[];
}

const Community: React.FC<CommunityProps> = ({ posts }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
       {/* Feed Section */}
       <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
             <h2 className="text-2xl font-bold">Community Feed</h2>
             <div className="flex gap-2">
                <button className="text-sm bg-neon-blue text-white px-3 py-1 rounded-lg">Trending</button>
                <button className="text-sm text-slate-400 hover:text-white px-3 py-1">Latest</button>
             </div>
          </div>

          {/* Post Input */}
          <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex gap-4">
             <div className="w-10 h-10 rounded-full bg-slate-700 flex-shrink-0"></div>
             <input type="text" placeholder="Share your victory..." className="flex-1 bg-slate-900 border-none rounded-lg px-4 focus:ring-1 focus:ring-neon-purple focus:outline-none text-sm" />
             <button className="bg-slate-700 hover:bg-neon-purple text-white px-4 rounded-lg font-medium transition-colors">Post</button>
          </div>

          {/* Posts */}
          <div className="space-y-6">
             {posts.map(post => (
                <div key={post.id} className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
                   <div className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                         <img src={post.avatar} alt={post.author} className="w-10 h-10 rounded-full" />
                         <div>
                            <h4 className="font-bold text-white text-sm">{post.author}</h4>
                            <p className="text-xs text-slate-400">{post.timestamp}</p>
                         </div>
                      </div>
                      {post.isLive && (
                         <span className="bg-red-500/10 text-red-500 text-xs font-bold px-2 py-1 rounded flex items-center gap-1 animate-pulse">
                            <Radio className="w-3 h-3" /> LIVE
                         </span>
                      )}
                   </div>
                   
                   <div className="px-4 pb-2">
                      <p className="text-slate-200 text-sm mb-3">{post.content}</p>
                   </div>

                   {post.image && (
                      <div className="w-full h-64 bg-slate-900 relative group cursor-pointer">
                         <img src={post.image} alt="Post content" className="w-full h-full object-cover" />
                         <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <PlayCircle className="w-12 h-12 text-white" />
                         </div>
                      </div>
                   )}

                   <div className="p-4 border-t border-slate-700 flex gap-6 text-slate-400">
                      <button className="flex items-center gap-2 hover:text-red-500 transition-colors">
                         <Heart className="w-5 h-5" /> <span className="text-xs font-bold">{post.likes}</span>
                      </button>
                      <button className="flex items-center gap-2 hover:text-neon-blue transition-colors">
                         <MessageCircle className="w-5 h-5" /> <span className="text-xs font-bold">{post.comments}</span>
                      </button>
                      <button className="flex items-center gap-2 hover:text-white transition-colors ml-auto">
                         <Share className="w-5 h-5" />
                      </button>
                   </div>
                </div>
             ))}
          </div>
       </div>

       {/* Sidebar */}
       <div className="space-y-6 hidden lg:block">
          <div className="bg-gradient-to-br from-neon-purple/20 to-slate-800 rounded-xl p-6 border border-slate-700">
             <h3 className="font-bold text-lg mb-2">Featured Stream</h3>
             <div className="aspect-video bg-black rounded-lg mb-3 relative overflow-hidden group">
                <div className="absolute top-2 left-2 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">LIVE</div>
                <img src="https://picsum.photos/400/225?random=99" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <PlayCircle className="w-12 h-12 text-white drop-shadow-lg" />
                </div>
             </div>
             <p className="font-bold text-white truncate">Grand Finals: Team A vs Team B</p>
             <p className="text-xs text-slate-400">12.5k Viewers</p>
          </div>

          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
             <h3 className="font-bold text-lg mb-4">Trending Games</h3>
             <div className="space-y-3">
                {['BGMI', 'Free Fire MAX', 'Valorant', 'Ludo King', 'Call of Duty: Mobile'].map((game, i) => (
                   <div key={i} className="flex items-center justify-between group cursor-pointer">
                      <span className="text-slate-300 group-hover:text-neon-blue transition-colors">{game}</span>
                      <span className="text-xs bg-slate-700 px-2 py-1 rounded text-slate-400">{10 - i}k Live</span>
                   </div>
                ))}
             </div>
          </div>
       </div>
    </div>
  );
};

export default Community;
