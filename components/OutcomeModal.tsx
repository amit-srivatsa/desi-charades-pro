import React from 'react';
import { Player } from '../types';

interface OutcomeModalProps {
  onFinalize: (winner: Player | null) => void;
}

export const OutcomeModal: React.FC<OutcomeModalProps> = ({ onFinalize }) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex flex-col items-center justify-center p-6 text-center animate-fade-in">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">Round Over</h2>
        <p className="text-white/60 mb-10 text-lg">Who guessed correctly?</p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-3xl">
            <button onClick={() => onFinalize('Amit')} className="p-6 rounded-2xl bg-[#1C1C1E] border border-white/10 hover:bg-blue-500/20 hover:border-blue-500 transition-all group active:scale-95">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-blue-500 mx-auto mb-4 flex items-center justify-center text-xl md:text-2xl font-bold text-white shadow-lg shadow-blue-500/30">A</div>
                <span className="text-xl font-bold block group-hover:text-blue-400 transition-colors">Amit</span>
            </button>
            <button onClick={() => onFinalize('Latika')} className="p-6 rounded-2xl bg-[#1C1C1E] border border-white/10 hover:bg-purple-500/20 hover:border-purple-500 transition-all group active:scale-95">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-purple-500 mx-auto mb-4 flex items-center justify-center text-xl md:text-2xl font-bold text-white shadow-lg shadow-purple-500/30">L</div>
                <span className="text-xl font-bold block group-hover:text-purple-400 transition-colors">Latika</span>
            </button>
            <button onClick={() => onFinalize('Aditya')} className="p-6 rounded-2xl bg-[#1C1C1E] border border-white/10 hover:bg-orange-500/20 hover:border-orange-500 transition-all group active:scale-95">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-orange-500 mx-auto mb-4 flex items-center justify-center text-xl md:text-2xl font-bold text-white shadow-lg shadow-orange-500/30">Ad</div>
                <span className="text-xl font-bold block group-hover:text-orange-400 transition-colors">Aditya</span>
            </button>
             <button onClick={() => onFinalize('Saumitra')} className="p-6 rounded-2xl bg-[#1C1C1E] border border-white/10 hover:bg-green-500/20 hover:border-green-500 transition-all group active:scale-95">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-green-500 mx-auto mb-4 flex items-center justify-center text-xl md:text-2xl font-bold text-white shadow-lg shadow-green-500/30">S</div>
                <span className="text-xl font-bold block group-hover:text-green-400 transition-colors">Saumitra</span>
            </button>
        </div>
        
        <button onClick={() => onFinalize(null)} className="mt-12 px-8 py-3 rounded-full border border-white/20 text-white/50 hover:text-white hover:bg-white/10 transition-colors hover:border-white/50">
            Nobody / Failed
        </button>
    </div>
  );
};