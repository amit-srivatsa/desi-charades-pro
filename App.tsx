import React, { useState, useEffect, useCallback } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { CardData, Player, Scores, GameState } from './types';
import { DATABASE, INITIAL_SCORES } from './constants';
import { StartScreen } from './components/StartScreen';
import { GameScreen } from './components/GameScreen';
import { OutcomeModal } from './components/OutcomeModal';
import { LeaderboardModal } from './components/LeaderboardModal';
import { LeaderboardStrip } from './components/LeaderboardStrip';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('start');
  const [scores, setScores] = useState<Scores>(INITIAL_SCORES);
  const [availableCards, setAvailableCards] = useState<CardData[]>([]);
  const [currentCard, setCurrentCard] = useState<CardData | null>(null);
  const [lastWinner, setLastWinner] = useState<Player | null>(null);

  // Shuffle logic
  const shuffle = <T,>(array: T[]): T[] => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  const handleStartGame = () => {
    const shuffled = shuffle(DATABASE);
    setAvailableCards(shuffled);
    startNextRound(shuffled);
  };

  const startNextRound = (deck: CardData[]) => {
    let currentDeck = [...deck];
    if (currentDeck.length === 0) {
      currentDeck = shuffle(DATABASE);
    }
    
    const nextCard = currentDeck.pop();
    setAvailableCards(currentDeck);
    setCurrentCard(nextCard || null);
    setGameState('playing');
    setLastWinner(null);
  };

  const handleEndRound = () => {
    setGameState('outcome');
  };

  const handleFinalizeRound = (winner: Player | null) => {
    if (winner) {
      setScores(prev => ({
        ...prev,
        [winner]: prev[winner] + 1
      }));
    }
    setLastWinner(winner);
    setGameState('leaderboard');
  };

  const handleUndoScore = () => {
    if (lastWinner) {
      setScores(prev => ({
        ...prev,
        [lastWinner]: prev[lastWinner] - 1
      }));
    }
    setGameState('outcome');
  };

  const handleNextRound = () => {
    startNextRound(availableCards);
  };

  return (
    <div className="h-screen w-full flex flex-col items-center overflow-hidden bg-black text-white relative">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0a] to-[#111] -z-10" />

      {/* Leaderboard Strip (Always visible except possibly on start screen, but design keeps it) */}
      <LeaderboardStrip scores={scores} onEndRound={gameState === 'playing' ? handleEndRound : undefined} />

      {/* Main Content Area */}
      <main className="flex-1 w-full h-full relative z-10">
        {gameState === 'start' && <StartScreen onStart={handleStartGame} />}
        
        {gameState === 'playing' && currentCard && (
          <GameScreen 
            card={currentCard} 
            onEndRound={handleEndRound} 
          />
        )}
      </main>

      {/* Modals */}
      {gameState === 'outcome' && (
        <OutcomeModal onFinalize={handleFinalizeRound} />
      )}

      {gameState === 'leaderboard' && (
        <LeaderboardModal 
            scores={scores} 
            onNextRound={handleNextRound} 
            onUndo={handleUndoScore}
        />
      )}

      <Analytics />
    </div>
  );
};

export default App;