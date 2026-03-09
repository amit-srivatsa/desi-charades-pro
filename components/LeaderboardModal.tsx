import React from 'react';
import { Scores } from '../types';

interface LeaderboardModalProps {
  scores: Scores;
  onNextRound: () => void;
  onUndo: () => void;
}

export const LeaderboardModal: React.FC<LeaderboardModalProps> = ({ scores, onNextRound, onUndo }) => {
  // Sort players by score
  const sortedPlayers = (Object.keys(scores) as Array<keyof Scores>).sort((a, b) => scores[b] - scores[a]);

  const getColor = (name: string) => {
    switch(name) {
        case 'Amit': return 'text-blue-400';
        case 'Latika': return 'text-purple-400';
        case 'Aditya': return 'text-orange-400';
        case 'Saumitra': return 'text-green-400';
        default: return 'text-white';
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
        <h1 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-white to-purple-500 mb-12 drop-shadow-2xl">
            Leaderboard
        </h1>
        
        <div className="w-full max-w-md space-y-4 mb-10">
            {sortedPlayers.map((player, index) => {
                // Shared rank logic: If score is equal to the previous player's score, share the rank.
                // We find the first index where this score appears to determine the rank (Standard Competition Ranking).
                const rank = sortedPlayers.findIndex(p => scores[p] === scores[player]) + 1;

                return (
                    <div key={player} className="flex justify-between items-center p-5 bg-white/5 rounded-2xl border border-white/10 relative overflow-hidden">
                        <div className="flex items-center gap-4 relative z-10">
                            <span className="text-white/20 font-bold text-xl w-6">#{rank}</span>
                            <span className={`text-2xl font-bold ${getColor(player)}`}>{player}</span>
                        </div>
                        <span className="text-3xl font-black text-white relative z-10">{scores[player]}</span>
                        
                        {/* Subtle progress bar background based on max score (assumed max 10 for visuals) */}
                        <div 
                            className="absolute left-0 top-0 h-full bg-white/5 z-0" 
                            style={{ width: `${Math.min(scores[player] * 10, 100)}%` }} 
                        />
                    </div>
                );
            })}
        </div>

        <div className="flex flex-col gap-4 items-center">
            <button 
                onClick={onNextRound} 
                className="px-12 py-5 bg-white text-black font-bold text-xl rounded-full hover:bg-gray-200 transition-all active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.2)] flex items-center gap-3"
            >
                <span>Start Next Round</span>
                <span>➡️</span>
            </button>

            <button 
                onClick={onUndo}
                className="text-white/40 text-sm hover:text-white hover:underline transition-colors mt-2"
            >
                Scored incorrectly? Undo
            </button>
        </div>
    </div>
  );
};