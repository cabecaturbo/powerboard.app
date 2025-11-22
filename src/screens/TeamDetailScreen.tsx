import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TeamRanking } from '../types/rankings';
import { TrendPill } from '../components/TrendPill';

interface TeamDetailScreenProps {
  route: {
    params: {
      team: TeamRanking;
    };
  };
  navigation: any;
}

export default function TeamDetailScreen({ route, navigation }: TeamDetailScreenProps) {
  const { team } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} activeOpacity={0.7}>
          <Ionicons name="chevron-back" size={24} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Team Details</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.rankSection}>
          <View style={styles.rankBadge}>
            <Text style={styles.rankText}>#{team.rank}</Text>
          </View>
        </View>

        <Text style={styles.name}>{team.name}</Text>

        <View style={styles.trendSection}>
          <Text style={styles.trendLabel}>Rank Trend</Text>
          <TrendPill trend={team.trend} />
        </View>

        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Team Statistics</Text>
          
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Record</Text>
            <Text style={styles.statValue}>{team.record}</Text>
          </View>

          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Net Rating</Text>
            <Text style={styles.statValue}>{team.netRating}</Text>
          </View>

          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Current Streak</Text>
            <Text style={styles.statValue}>{team.streak}</Text>
          </View>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>Additional Info</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Current Rank:</Text>
            <Text style={styles.infoValue}>#{team.rank}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Net Rating:</Text>
            <Text style={styles.infoValue}>{team.netRating}</Text>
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
  rankSection: {
    alignItems: 'center',
    marginBottom: 16,
  },
  rankBadge: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rankText: {
    fontSize: 48,
    fontWeight: '700',
    color: '#111827',
  },
  name: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 24,
    textAlign: 'center',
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  statLabel: {
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '500',
  },
  statValue: {
    fontSize: 16,
    color: '#111827',
    fontWeight: '600',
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

