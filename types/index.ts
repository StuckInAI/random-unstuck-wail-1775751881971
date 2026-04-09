export interface MiniGame {
  id: string;
  title: string;
  category: string;
  description: string;
  duration: string;
  players: string;
  instructions: string[];
  emoji: string;
  color: string;
}

export type GameCategory = 'icebreaker' | 'brainstorm' | 'pitch' | 'team' | 'focus' | 'energy';
