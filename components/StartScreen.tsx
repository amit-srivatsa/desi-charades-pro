import React from 'react';

interface StartScreenProps {
  onStart: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full max-w-md mx-auto p-6 space-y-12 animate-fade-in z-40 relative">
      <div className="text-center space-y-4">
        <h1 className="text-7xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-br from-indigo-400 via-white to-purple-400 drop-shadow-2xl">
          10 Qs
        </h1>
        <p className="text-2xl text-white/60 font-medium tracking-wide">Desi Pro Edition</p>
      </div>
      
      <div className="w-full space-y-4">
        <button 
          onClick={onStart} 
          className="w-full py-5 bg-white text-black font-bold text-xl rounded-[1.5rem] hover:bg-gray-100 active:scale-95 transition-all shadow-[0_0_40px_rgba(255,255,255,0.15)] flex items-center justify-center gap-2 group"
        >
          <span>Start Game</span>
          <span className="group-hover:translate-x-1 transition-transform">🚀</span>
        </button>
        <p className="text-center text-white/20 text-xs uppercase tracking-widest">
            Tap to begin
        </p>
      </div>
    </div>
  );
};