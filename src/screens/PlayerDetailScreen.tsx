import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PlayerRanking } from '../types/rankings';
import { TrendPill } from '../components/TrendPill';

interface PlayerDetailScreenProps {
  route: {
    params: {
      player: PlayerRanking;
    };
  };
  navigation: any;
}

// Helper to get initials from player name
const getInitials = (name: string): string => {
  const parts = name.split(' ');
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
};

const PlayerAvatar: React.FC<{ name: string; avatarUrl?: string }> = ({ name, avatarUrl }) => {
  if (avatarUrl) {
    return <Image source={{ uri: avatarUrl }} style={styles.largeAvatar} />;
  }
  return (
    <View style={styles.largeAvatarPlaceholder}>
      <Text style={styles.largeAvatarText}>{getInitials(name)}</Text>
    </View>
  );
};

export default function PlayerDetailScreen({ route, navigation }: PlayerDetailScreenProps) {
  const { player } = route.params;

  // Parse stats from line (e.g., "30.2 PPG · 7.1 APG · 8.5 RPG")
  const statsParts = player.line.split(' · ');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} activeOpacity={0.7}>
          <Ionicons name="chevron-back" size={24} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Player Details</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.avatarSection}>
          <PlayerAvatar name={player.name} avatarUrl={player.avatarUrl} />
          <View style={styles.rankBadge}>
            <Text style={styles.rankBadgeText}>#{player.rank}</Text>
          </View>
        </View>

        <Text style={styles.name}>
          #{player.rank} {player.name}
        </Text>
        <Text style={styles.team}>{player.team}</Text>

        <View style={styles.trendSection}>
          <Text style={styles.trendLabel}>Rank Trend</Text>
          <TrendPill trend={player.trend} />
        </View>

        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Statistics</Text>
          {statsParts.map((stat, index) => (
            <View key={index} style={styles.statRow}>
              <Text style={styles.statText}>{stat}</Text>
            </View>
          ))}
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>Additional Info</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Team:</Text>
            <Text style={styles.infoValue}>{player.team}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Current Rank:</Text>
            <Text style={styles.infoValue}>#{player.rank}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  content: {
    padding: 16,
    alignItems: 'center',
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: 16,
    position: 'relative',
  },
  largeAvatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 12,
  },
  largeAvatarPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  largeAvatarText: {
    fontSize: 36,
    fontWeight: '700',
    color: '#6B7280',
  },
  rankBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#5B7FFF',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    overflow: 'hidden',
  },
  rankBadgeText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  name: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
    textAlign: 'center',
  },
  team: {
    fontSize: 18,
    color: '#6B7280',
    marginBottom: 24,
  },
  trendSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
    gap: 8,
  },
  trendLabel: {
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '600',
  },
  statsSection: {
    width: '100%',
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
  },
  statRow: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  statText: {
    fontSize: 16,
    color: '#111827',
    fontWeight: '500',
  },
  infoSection: {
    width: '100%',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  infoLabel: {
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 16,
    color: '#111827',
    fontWeight: '600',
  },
});

