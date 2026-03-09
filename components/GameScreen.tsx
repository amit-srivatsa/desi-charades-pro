import React, { useState, useEffect, useCallback, useRef } from 'react';
import { CardData } from '../types';

interface GameScreenProps {
  card: CardData;
  onEndRound: () => void;
}

export const GameScreen: React.FC<GameScreenProps> = ({ card, onEndRound }) => {
  const [attempts, setAttempts] = useState([false, false, false]); // true = used/failed
  const [factsRevealed, setFactsRevealed] = useState([false, false, false]);
  const [timeLeft, setTimeLeft] = useState(240); // 4 minutes
  const [activeHint, setActiveHint] = useState<{ text: string; type: 'tough' | 'easy' } | null>(null);
  
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Helper for speech
  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const msg = new SpeechSynthesisUtterance(text);
      msg.rate = 1.1;
      msg.pitch = 1;
      window.speechSynthesis.speak(msg);
    }
  };

  // Helper for beep
  const beep = () => {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.frequency.value = 800;
    osc.type = 'sine';
    
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + 0.1);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  };

  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
            speak("Time's up. Round over.");
            onEndRound();
            return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [onEndRound]);

  // Handle timer announcements and effects
  useEffect(() => {
    // Announce every 30 seconds
    if (timeLeft > 0 && timeLeft < 240 && timeLeft % 30 === 0) {
        const mins = Math.floor(timeLeft / 60);
        const secs = timeLeft % 60;
        let timeString = "";
        if (mins > 0) timeString += `${mins} minute${mins > 1 ? 's' : ''}`;
        if (secs > 0) timeString += ` ${secs} seconds`;
        speak(`${timeString} left`);
    }

    // Beep last 10 seconds
    if (timeLeft <= 10 && timeLeft > 0) {
        beep();
    }
  }, [timeLeft]);

  // Initial load
  useEffect(() => {
    startTimer();
    return () => {
        if (timerRef.current) clearInterval(timerRef.current);
        window.speechSynthesis.cancel();
    };
  }, [startTimer]);

  const markAttempt = (index: number) => {
    const newAttempts = [...attempts];
    newAttempts[index] = true;
    setAttempts(newAttempts);

    // Check if all failed
    if (newAttempts.every(a => a)) {
        onEndRound();
    }
  };

  const revealFact = (index: number) => {
    const newFacts = [...factsRevealed];
    newFacts[index] = true;
    setFactsRevealed(newFacts);
  };
  
  const showHint = (type: 'tough' | 'easy') => {
      if (type === 'tough') setActiveHint({ text: card.h1, type: 'tough' });
      else setActiveHint({ text: card.h2, type: 'easy' });
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") onEndRound();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onEndRound]);

  const isLowTime = timeLeft <= 30;
  const isCriticalTime = timeLeft <= 10;
  
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const timeDisplay = `${minutes}:${seconds.toString().padStart(2, '0')}`;

  return (
    <div className="w-full h-full flex flex-col p-4 md:p-6 max-w-[90rem] mx-auto pt-16 md:pt-20">
        
        {/* TOP SECTION: Name Card & Attempts */}
        <div className="w-full flex-none mb-2 md:mb-4 flex flex-col items-center">
            
            <div className={`relative overflow-hidden w-full bg-[#1C1C1E] border border-white/10 rounded-[2.5rem] p-6 md:p-12 min-h-[220px] md:min-h-[280px] flex flex-col items-center justify-center text-center shadow-2xl transition-all duration-300 animate-fade-in z-20 ${isCriticalTime ? 'pulse-red' : ''}`}>
                <div className="nebula-bg"></div>
                
                {/* Timer Bar */}
                <div className="absolute top-0 left-0 w-full h-2 bg-white/5">
                    <div 
                        className={`h-full transition-all duration-1000 ease-linear w-full ${isLowTime ? 'bg-red-500' : 'bg-indigo-500'}`}
                        style={{ width: `${(timeLeft / 240) * 100}%` }}
                    />
                </div>
                
                <h2 className="relative z-10 text-5xl md:text-8xl font-bold text-white tracking-tight leading-tight drop-shadow-lg mb-4">
                    {card.n}
                </h2>

                {/* Attempts */}
                <div className="relative z-10 flex gap-4 mt-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-white/30 self-center mr-2">Attempts:</span>
                    {attempts.map((used, idx) => (
                        <button 
                            key={idx}
                            onClick={() => !used && markAttempt(idx)}
                            disabled={used}
                            className={`w-10 h-10 rounded-full border-2 font-bold text-lg flex items-center justify-center transition-colors ${
                                used 
                                ? "border-red-500 bg-red-500/20 text-red-500 animate-nudge" 
                                : "border-white/20 hover:border-white/50 text-white/50"
                            }`}
                        >
                            {used ? "✕" : idx + 1}
                        </button>
                    ))}
                </div>
            </div>

            {/* Auto Hint Box */}
            {activeHint && (
                <div className="w-[90%] md:w-[60%] -mt-6 pt-10 pb-4 px-6 bg-[#2C2C2E]/95 backdrop-blur-md rounded-b-[2rem] border-x border-b border-white/10 text-center animate-slide-down z-10 shadow-xl">
                    <span className="text-xs font-bold uppercase tracking-widest text-yellow-400 mb-1 block">
                        {activeHint.type === 'tough' ? 'Cryptic Hint' : 'Easy Hint'}
                    </span>
                    <p className="text-lg md:text-xl font-medium text-white">{activeHint.text}</p>
                </div>
            )}
        </div>

        {/* BOTTOM SECTION: Grid */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-stretch border-t border-white/5 pt-4 pb-4">
            
            {/* LEFT: Timer */}
            <div className="glass-panel rounded-[2rem] flex flex-col items-center justify-center p-4 relative overflow-hidden order-2 md:order-1">
                 <div className={`text-[6rem] md:text-[8rem] lg:text-[9rem] leading-[0.8] font-black tracking-tighter tabular-nums transition-colors duration-500 text-center drop-shadow-2xl ${isLowTime ? 'text-red-500' : 'text-white'}`}>
                    {timeDisplay}
                </div>
                <div className="mt-4 flex flex-col items-center">
                    <p className="text-white/30 text-xs font-bold tracking-[0.2em] uppercase">Time Left</p>
                </div>
            </div>

            {/* MIDDLE: Controls (Hints) */}
            <div className="glass-panel rounded-[2rem] flex flex-col items-center justify-center p-6 space-y-4 order-3 md:order-2">
                <h3 className="text-white/40 text-xs font-bold tracking-[0.2em] uppercase mb-2">Hints</h3>
                <div className="flex flex-col w-full gap-3">
                    <button onClick={() => showHint('tough')} className="bg-white/5 p-4 rounded-xl flex items-center justify-between border border-white/5 hover:bg-yellow-500/20 hover:border-yellow-500/30 transition-colors group">
                        <span className="text-white/70 font-medium group-hover:text-yellow-200">Reveal Hint 1</span>
                        <span className="text-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity text-xl">?</span>
                    </button>
                    <button onClick={() => showHint('easy')} className="bg-white/5 p-4 rounded-xl flex items-center justify-between border border-white/5 hover:bg-green-500/20 hover:border-green-500/30 transition-colors group">
                        <span className="text-white/70 font-medium group-hover:text-green-200">Reveal Hint 2</span>
                        <span className="text-green-500 opacity-0 group-hover:opacity-100 transition-opacity text-xl">!</span>
                    </button>
                    <button onClick={onEndRound} className="bg-white/5 p-4 rounded-xl flex items-center justify-between border border-white/5 hover:bg-red-500/10 hover:border-red-500/30 transition-colors group mt-2">
                        <span className="text-white/50 font-medium group-hover:text-red-300">End Round</span>
                        <kbd className="px-2 py-1 bg-black/20 rounded text-white/30 font-mono text-xs border border-white/10">Esc</kbd>
                    </button>
                </div>
            </div>

            {/* RIGHT: Player Facts */}
            <div className="glass-panel rounded-[2rem] flex flex-col p-6 order-1 md:order-3 relative overflow-hidden">
                <div className="flex-1 flex flex-col items-center justify-center space-y-6">
                    <h3 className="text-white/40 text-xs font-bold tracking-[0.2em] uppercase text-center">Clues for Players</h3>
                    <div className="flex gap-4 w-full justify-center">
                        {[1, 2, 3].map((n, idx) => (
                             <button 
                                key={n}
                                onClick={() => revealFact(idx)} 
                                className={`w-12 h-12 rounded-full border transition-all active:scale-95 flex items-center justify-center text-lg font-bold ${
                                    factsRevealed[idx]
                                    ? "border-indigo-500/50 bg-indigo-500 text-white shadow-[0_0_15px_rgba(99,102,241,0.5)]"
                                    : "border-white/20 bg-white/5 hover:bg-white/10 text-white"
                                }`}
                            >
                                {n}
                            </button>
                        ))}
                    </div>
                    
                    {/* Fact Display Area */}
                    <div className="w-full bg-black/20 rounded-xl p-4 min-h-[80px] flex items-center justify-center text-center border border-white/5">
                        {factsRevealed.some(f => f) ? (
                            <div className="space-y-2">
                                {factsRevealed[0] && <p className="text-indigo-300 text-sm font-medium animate-fade-in border-b border-white/5 pb-1 last:border-0">{card.f1}</p>}
                                {factsRevealed[1] && <p className="text-indigo-300 text-sm font-medium animate-fade-in border-b border-white/5 pb-1 last:border-0">{card.f2}</p>}
                                {factsRevealed[2] && <p className="text-indigo-300 text-sm font-medium animate-fade-in border-b border-white/5 pb-1 last:border-0">{card.f3}</p>}
                            </div>
                        ) : (
                            <p className="text-white/60 text-xs font-medium leading-tight">If guesser is stuck, tap above to reveal a fact.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};