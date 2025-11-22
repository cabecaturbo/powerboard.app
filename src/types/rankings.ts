export type RankingsTab = 'Teams' | 'Players';

export interface TeamRanking {
  id: string;
  rank: number;
  name: string;
  record: string;      // "24–5"
  netRating: string;   // "+7.8"
  streak: string;      // "W5"
  trend: number;       // +3, -2, etc.
}

export interface PlayerRanking {
  id: string;
  rank: number;
  name: string;
  team: string;        // "LAL"
  line: string;        // "30.2 PPG · 7.1 APG · 8.5 RPG"
  trend: number;
  avatarUrl?: string;  // Optional player headshot/avatar URL
}

export interface RankingNotification {
  id: string;
  icon: string;        // temp SF-like identifier or local name
  category: string;    // "Player alert", "Team alert"
  title: string;
  subtitle: string;
  timeLabel: string;   // "12:19 AM" or "May 6, 2024"
  isUnread: boolean;
  section: 'Today' | 'Earlier';
}

