import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { PlayerRanking } from '../types/rankings';
import { TrendPill } from './TrendPill';

interface PlayerRankingRowProps {
  player: PlayerRanking;
  onPress?: () => void;
}

// Helper to get initials from player name
const getInitials = (name: string): string => {
  const parts = name.split(' ');
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
};

// Placeholder avatar - can be replaced with actual image URL later
const PlayerAvatar: React.FC<{ name: string; avatarUrl?: string }> = ({ name, avatarUrl }) => {
  if (avatarUrl) {
    return (
      <Image
        source={{ uri: avatarUrl }}
        style={styles.avatar}
      />
    );
  }
  // Placeholder circle with initials (to avoid legal issues with player photos)
  return (
    <View style={styles.avatarPlaceholder}>
      <Text style={styles.avatarText}>{getInitials(name)}</Text>
    </View>
  );
};

export const PlayerRankingRow: React.FC<PlayerRankingRowProps> = ({ player, onPress }) => {
  const content = (
    <View style={styles.container}>
      <PlayerAvatar name={player.name} avatarUrl={player.avatarUrl} />
      <View style={styles.content}>
        <Text style={styles.name}>
          <Text style={styles.rankNumber}>#{player.rank}</Text> {player.name} · {player.team}
        </Text>
        <Text style={styles.stats}>{player.line}</Text>
      </View>
      <TrendPill trend={player.trend} />
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
    backgroundColor: '#F3F4F6',
  },
  avatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  content: {
    flex: 1,
  },
  name: {
    fontSize: 17,
    fontWeight: '800',
    color: '#000000',
    marginBottom: 4,
    letterSpacing: -0.3,
  },
  rankNumber: {
    color: '#4169E1', // Royal blue
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  stats: {
    fontSize: 13,
    color: '#6B7280',
  },
});

