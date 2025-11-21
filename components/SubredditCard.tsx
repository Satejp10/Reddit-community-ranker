import React from 'react';
import { Subreddit } from '../types';
import { Users, Activity, ExternalLink } from 'lucide-react';

interface SubredditCardProps {
  data: Subreddit;
  rank: number;
}

const formatNumber = (num: number) => {
  return new Intl.NumberFormat('en-US', {
    notation: "compact",
    maximumFractionDigits: 1
  }).format(num);
};

export const SubredditCard: React.FC<SubredditCardProps> = ({ data, rank }) => {
  return (
    <div className="group relative flex flex-col justify-between h-full p-6 bg-zinc-800/40 border border-zinc-700/50 rounded-2xl hover:border-reddit/50 hover:bg-zinc-800/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl overflow-hidden">
      
      {/* Rank Badge */}
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
         <span className="text-6xl font-black text-white">#{rank}</span>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3 relative z-10">
          <span className="px-2 py-1 text-xs font-medium text-blue-300 bg-blue-900/30 rounded-md border border-blue-800/50">
            {data.category}
          </span>
        </div>

        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-reddit transition-colors relative z-10 truncate">
          {data.name}
        </h3>
        
        <p className="text-sm text-zinc-400 mb-6 line-clamp-2 relative z-10 h-10">
          {data.description}
        </p>
      </div>

      <div className="relative z-10">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex flex-col p-2 rounded-lg bg-zinc-900/50 border border-zinc-800">
            <div className="flex items-center gap-1.5 text-zinc-500 mb-1">
              <Users className="w-3.5 h-3.5" />
              <span className="text-xs font-medium uppercase tracking-wider">Members</span>
            </div>
            <span className="text-lg font-semibold text-white">{formatNumber(data.subscriberCount)}</span>
          </div>
          
          <div className="flex flex-col p-2 rounded-lg bg-zinc-900/50 border border-zinc-800">
            <div className="flex items-center gap-1.5 text-zinc-500 mb-1">
              <Activity className="w-3.5 h-3.5 text-green-500" />
              <span className="text-xs font-medium uppercase tracking-wider">Active</span>
            </div>
            <span className="text-lg font-semibold text-green-400">{formatNumber(data.activeUserCount)}</span>
          </div>
        </div>

        <a 
          href={data.url}
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center justify-center w-full gap-2 py-2.5 text-sm font-medium text-white bg-zinc-700/50 hover:bg-reddit hover:text-white rounded-lg transition-colors duration-200 group/btn"
        >
          Visit Community
          <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
        </a>
      </div>
    </div>
  );
};