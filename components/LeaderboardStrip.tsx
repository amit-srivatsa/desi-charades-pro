import React from 'react';
import { Scores } from '../types';

interface LeaderboardStripProps {
  scores: Scores;
  onEndRound?: () => void;
}

export const LeaderboardStrip: React.FC<LeaderboardStripProps> = ({ scores, onEndRound }) => {
  return (
    <div className="absolute top-0 w-full z-50 px-4 py-3 flex justify-between items-center bg-black/40 backdrop-blur-md border-b border-white/5">
      <div className="flex gap-4 md:gap-6 text-xs md:text-sm font-bold tracking-wide overflow-x-auto no-scrollbar">
        <span className="text-white/40 uppercase mr-2 self-center hidden md:inline">Leaderboard</span>
        <div className="flex items-center gap-2 whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]"></span> 
            <span className="text-white/70">Amit:</span> 
            <span className="text-white">{scores.Amit}</span>
        </div>
        <div className="flex items-center gap-2 whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.6)]"></span> 
            <span className="text-white/70">Latika:</span> 
            <span className="text-white">{scores.Latika}</span>
        </div>
        <div className="flex items-center gap-2 whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.6)]"></span> 
            <span className="text-white/70">Aditya:</span> 
            <span className="text-white">{scores.Aditya}</span>
        </div>
        <div className="flex items-center gap-2 whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span> 
            <span className="text-white/70">Saumitra:</span> 
            <span className="text-white">{scores.Saumitra}</span>
        </div>
      </div>
      
      {onEndRound && (
        <button 
          onClick={onEndRound} 
          className="glass-button px-4 py-1.5 rounded-full text-xs font-bold text-red-400 hover:bg-red-500/20 border border-red-500/20 whitespace-nowrap ml-4"
        >
          End Round
        </button>
      )}
    </div>
  );
};