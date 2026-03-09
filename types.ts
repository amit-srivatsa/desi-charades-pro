export interface CardData {
  n: string; // Name
  h1: string; // Hint 1
  h2: string; // Hint 2
  f1: string; // Fact 1
  f2: string; // Fact 2
  f3: string; // Fact 3
}

export type Player = 'Amit' | 'Latika' | 'Aditya' | 'Saumitra';

export type Scores = Record<Player, number>;

export type GameState = 'start' | 'playing' | 'outcome' | 'leaderboard';
