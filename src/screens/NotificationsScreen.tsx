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
import { HeaderTabs } from '../components/HeaderTabs';
import { FilterChipsRow } from '../components/FilterChipsRow';
import { NotificationRow } from '../components/NotificationRow';
import { RankingNotification } from '../types/rankings';

// Mock data
const mockNotifications: RankingNotification[] = [
  {
    id: 'n1',
    icon: '🏀',
    category: 'Player alert',
    title: 'LeBron James is up',
    subtitle: 'LeBron James moved up 3 spots to #1 in the rankings after last night\'s performance',
    timeLabel: '12:19 AM',
    isUnread: true,
    section: 'Today',
  },
  {
    id: 'n2',
    icon: '🏆',
    category: 'Team alert',
    title: 'Boston Celtics ranking update',
    subtitle: 'Boston Celtics moved up 1 spot to #1 after winning their last 5 games',
    timeLabel: '11:45 PM',
    isUnread: true,
    section: 'Today',
  },
  {
    id: 'n3',
    icon: '⭐',
    category: 'Player alert',
    title: 'Jayson Tatum performance alert',
    subtitle: 'Jayson Tatum scored 35+ points in consecutive games',
    timeLabel: '10:30 PM',
    isUnread: false,
    section: 'Today',
  },
  {
    id: 'n4',
    icon: '🔥',
    category: 'Team alert',
    title: 'Milwaukee Bucks is up',
    subtitle: 'Milwaukee Bucks moved up 2 spots in the rankings after recent wins',
    timeLabel: 'May 6, 2024',
    isUnread: true,
    section: 'Earlier',
  },
  {
    id: 'n5',
    icon: '📊',
    category: 'Game alerts',
    title: 'Lakers vs Warriors game update',
    subtitle: 'The Lakers won 120-115, moving them up in the power rankings',
    timeLabel: 'May 6, 2024',
    isUnread: true,
    section: 'Earlier',
  },
  {
    id: 'n6',
    icon: '⚡',
    category: 'Player alert',
    title: 'Stephen Curry ranking change',
    subtitle: 'Stephen Curry dropped 2 spots after missing last 3 games due to injury',
    timeLabel: 'May 4, 2024',
    isUnread: true,
    section: 'Earlier',
  },
  {
    id: 'n7',
    icon: '🎯',
    category: 'Team alert',
    title: 'Denver Nuggets update',
    subtitle: 'Denver Nuggets maintained their position at #3 despite a loss',
    timeLabel: 'May 4, 2024',
    isUnread: true,
    section: 'Earlier',
  },
];

type NotificationTab = 'Notifications' | 'Messages';

interface SectionData {
  title: 'Today' | 'Earlier';
  data: RankingNotification[];
}

export default function NotificationsScreen() {
  const [activeTab, setActiveTab] = useState<NotificationTab>('Notifications');
  const [selectedChip, setSelectedChip] = useState('All');

  const filterChips = ['All', 'Teams', 'Players', 'Favorites', 'Game alerts'];

  const todayNotifications = mockNotifications.filter(
    (n) => n.section === 'Today'
  );
  const earlierNotifications = mockNotifications.filter(
    (n) => n.section === 'Earlier'
  );

  const getFilteredNotifications = (section: 'Today' | 'Earlier') => {
    const source = section === 'Today' ? todayNotifications : earlierNotifications;
    if (selectedChip === 'All') return source;
    if (selectedChip === 'Teams') return source.filter((n) => n.category.includes('Team'));
    if (selectedChip === 'Players') return source.filter((n) => n.category.includes('Player'));
    if (selectedChip === 'Game alerts') return source.filter((n) => n.category.includes('Game'));
    return source;
  };

  const renderSection = ({ item }: { item: SectionData }) => {
    if (item.data.length === 0) return null;

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{item.title}</Text>
        {item.data.map((notification, index) => (
          <NotificationRow
            key={notification.id}
            notification={notification}
            isLast={index === item.data.length - 1}
          />
        ))}
      </View>
    );
  };

  const todayData = getFilteredNotifications('Today');
  const earlierData = getFilteredNotifications('Earlier');

  const sections: SectionData[] = [
    ...(todayData.length > 0 ? [{ title: 'Today' as const, data: todayData }] : []),
    ...(earlierData.length > 0 ? [{ title: 'Earlier' as const, data: earlierData }] : []),
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity activeOpacity={0.7} style={styles.iconButton}>
          <Ionicons name="chevron-back" size={24} color="#111827" />
        </TouchableOpacity>
        <View style={styles.headerTabsContainer}>
          <HeaderTabs
            tabs={['Notifications', 'Messages']}
            activeTab={activeTab}
            onTabChange={(tab) => setActiveTab(tab as NotificationTab)}
          />
        </View>
        <View style={styles.rightIcons}>
          <TouchableOpacity activeOpacity={0.7} style={styles.iconButton}>
            <Ionicons name="trash-outline" size={24} color="#111827" />
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.7} style={styles.iconButton}>
            <Ionicons name="settings-outline" size={24} color="#111827" />
          </TouchableOpacity>
        </View>
      </View>

      <FilterChipsRow
        chips={filterChips}
        selectedChip={selectedChip}
        onChipSelect={setSelectedChip}
      />

      <FlatList
        data={sections}
        renderItem={renderSection}
        keyExtractor={(item) => `section-${item.title}`}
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
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  iconButton: {
    padding: 4,
  },
  headerTabsContainer: {
    flex: 1,
    marginHorizontal: 16,
  },
  rightIcons: {
    flexDirection: 'row',
    gap: 12,
  },
  listContent: {
    paddingVertical: 8,
  },
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
});

