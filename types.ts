
import { ReactNode } from "react";

export interface Level {
  id: number;
  clue: string;
  answer: string;
  verse?: string;
}

export interface BookSection {
  bookId: string;
  title: string;
  color: string;
  levels: Level[];
}

export interface Achievement {
  id: string;
  title: string;
  desc: string;
  icon: ReactNode;
  condition: (u: UserState) => boolean;
}

export type AvatarEffect = 'none' | 'extra_gold' | 'reveal_start';

export interface Avatar {
  id: string;
  name: string;
  description: string;
  cost: number;
  imgUrl?: string;
  icon?: ReactNode;
  effect: AvatarEffect;
  effectValue: number;
}

export interface MinigameStats {
  memoryWins: number;
  flappyHighScore: number;
  totalFlappyCoins: number;
}

export interface UserState {
  coins: number;
  lives: number;
  completedLevels: number[];
  chestProgress: number;
  unlockedAchievements: string[];
  tutorialSeen: boolean;
  ownedAvatars: string[];
  equippedAvatar: string;
  lastDailyClaim: string;
  // New fields for minigames
  lastPlayedMemory: string; // ISO Date string
  lastPlayedFlappy: string; // ISO Date string
  minigameStats: MinigameStats;
}

export interface FlyingItemData {
  id: number;
  type: 'coin' | 'life';
  startPos: { x: number; y: number };
  targetId: string;
}

export interface DailyVerse {
  text: string;
  reference: string;
}