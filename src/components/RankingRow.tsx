import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { TeamRanking } from '../types/rankings';
import { TrendPill } from './TrendPill';

interface RankingRowProps {
  team: TeamRanking;
  onPress?: () => void;
}

export const RankingRow: React.FC<RankingRowProps> = ({ team, onPress }) => {
  const content = (
    <View style={styles.container}>
      <View style={styles.rankBadge}>
        <Text style={styles.rankText}>#{team.rank}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.name}>{team.name}</Text>
        <Text style={styles.meta}>
          {team.record} · Net {team.netRating} · {team.streak}
        </Text>
      </View>
      <TrendPill trend={team.trend} />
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
  rankBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  rankText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  content: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  meta: {
    fontSize: 13,
    color: '#6B7280',
  },
});

