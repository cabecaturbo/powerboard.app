import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { HeaderTabs } from '../components/HeaderTabs';
import { FilterChipsRow } from '../components/FilterChipsRow';
import { RankingRow } from '../components/RankingRow';
import { PlayerRankingRow } from '../components/PlayerRankingRow';
import { Logo } from '../components/Logo';
import { RankingsTab, TeamRanking, PlayerRanking } from '../types/rankings';

// Mock data
const mockTeams: TeamRanking[] = [
  {
    id: '1',
    rank: 1,
    name: 'Boston Celtics',
    record: '24–5',
    netRating: '+7.8',
    streak: 'W5',
    trend: 0,
  },
  {
    id: '2',
    rank: 2,
    name: 'Milwaukee Bucks',
    record: '22–7',
    netRating: '+6.2',
    streak: 'W3',
    trend: 1,
  },
  {
    id: '3',
    rank: 3,
    name: 'Denver Nuggets',
    record: '21–8',
    netRating: '+5.9',
    streak: 'L1',
    trend: -1,
  },
  {
    id: '4',
    rank: 4,
    name: 'Phoenix Suns',
    record: '20–9',
    netRating: '+5.4',
    streak: 'W2',
    trend: 1,
  },
  {
    id: '5',
    rank: 5,
    name: 'Philadelphia 76ers',
    record: '19–10',
    netRating: '+4.8',
    streak: 'W1',
    trend: 2,
  },
  {
    id: '6',
    rank: 6,
    name: 'Los Angeles Lakers',
    record: '18–11',
    netRating: '+3.9',
    streak: 'W4',
    trend: 3,
  },
  {
    id: '7',
    rank: 7,
    name: 'Miami Heat',
    record: '17–12',
    netRating: '+3.5',
    streak: 'L2',
    trend: -2,
  },
  {
    id: '8',
    rank: 8,
    name: 'Dallas Mavericks',
    record: '17–12',
    netRating: '+3.2',
    streak: 'W1',
    trend: 1,
  },
];

const mockPlayers: PlayerRanking[] = [
  {
    id: 'p1',
    rank: 1,
    name: 'LeBron James',
    team: 'LAL',
    line: '30.2 PPG · 7.1 APG · 8.5 RPG',
    trend: 0,
  },
  {
    id: 'p2',
    rank: 2,
    name: 'Giannis Antetokounmpo',
    team: 'MIL',
    line: '28.9 PPG · 5.8 APG · 11.2 RPG',
    trend: 1,
  },
  {
    id: 'p3',
    rank: 3,
    name: 'Nikola Jokić',
    team: 'DEN',
    line: '26.5 PPG · 9.2 APG · 12.8 RPG',
    trend: -1,
  },
  {
    id: 'p4',
    rank: 4,
    name: 'Kevin Durant',
    team: 'PHX',
    line: '29.8 PPG · 5.1 APG · 6.7 RPG',
    trend: 1,
  },
  {
    id: 'p5',
    rank: 5,
    name: 'Luka Dončić',
    team: 'DAL',
    line: '31.4 PPG · 9.5 APG · 8.1 RPG',
    trend: 2,
  },
  {
    id: 'p6',
    rank: 6,
    name: 'Jayson Tatum',
    team: 'BOS',
    line: '27.2 PPG · 4.8 APG · 8.9 RPG',
    trend: 0,
  },
  {
    id: 'p7',
    rank: 7,
    name: 'Joel Embiid',
    team: 'PHI',
    line: '30.1 PPG · 3.4 APG · 11.3 RPG',
    trend: 3,
  },
  {
    id: 'p8',
    rank: 8,
    name: 'Stephen Curry',
    team: 'GSW',
    line: '26.8 PPG · 5.2 APG · 4.3 RPG',
    trend: -2,
  },
];

export default function HomeRankingsScreen() {
  const navigation = useNavigation<any>();
  const [activeTab, setActiveTab] = useState<RankingsTab>('Players');
  const [selectedChip, setSelectedChip] = useState('All');

  const filterChips = ['All', 'Top 10', 'Top 25', 'Favorites', 'Last 7 days'];

  const renderTeamItem = ({ item }: { item: TeamRanking }) => (
    <RankingRow
      team={item}
      onPress={() => navigation.navigate('TeamDetail', { team: item })}
    />
  );

  const renderPlayerItem = ({ item }: { item: PlayerRanking }) => (
    <PlayerRankingRow
      player={item}
      onPress={() => navigation.navigate('PlayerDetail', { player: item })}
    />
  );

  const getFilteredTeams = () => {
    if (selectedChip === 'Top 10') return mockTeams.slice(0, 10);
    if (selectedChip === 'Top 25') return mockTeams;
    return mockTeams;
  };

  const getFilteredPlayers = () => {
    if (selectedChip === 'Top 10') return mockPlayers.slice(0, 10);
    if (selectedChip === 'Top 25') return mockPlayers;
    return mockPlayers;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Logo />
        <TouchableOpacity activeOpacity={0.7}>
          <Ionicons name="settings-outline" size={24} color="#111827" />
        </TouchableOpacity>
      </View>

      <HeaderTabs
        tabs={['Players', 'Teams']}
        activeTab={activeTab}
        onTabChange={(tab) => setActiveTab(tab as RankingsTab)}
      />

      <View style={styles.chipsContainer}>
        <FilterChipsRow
          chips={filterChips}
          selectedChip={selectedChip}
          onChipSelect={setSelectedChip}
        />
      </View>

      <FlatList
        data={activeTab === 'Teams' ? getFilteredTeams() : getFilteredPlayers()}
        renderItem={
          activeTab === 'Teams' ? renderTeamItem : renderPlayerItem
        }
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  chipsContainer: {
    marginTop: 0,
    marginBottom: 8,
  },
  listContent: {
    paddingTop: 0,
    paddingVertical: 4,
  },
});

