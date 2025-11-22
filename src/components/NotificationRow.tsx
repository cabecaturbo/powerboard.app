import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RankingNotification } from '../types/rankings';

interface NotificationRowProps {
  notification: RankingNotification;
  isLast?: boolean;
}

export const NotificationRow: React.FC<NotificationRowProps> = ({
  notification,
  isLast = false,
}) => {
  return (
    <View>
      <View style={styles.container}>
        <View style={styles.icon}>
          <Text style={styles.iconText}>{notification.icon}</Text>
        </View>
        <View style={styles.content}>
          <View style={styles.metaRow}>
            <Text style={styles.category}>{notification.category}</Text>
            <Text style={styles.timeLabel}>{notification.timeLabel}</Text>
          </View>
          <Text style={styles.title}>{notification.title}</Text>
          <Text style={styles.subtitle} numberOfLines={2}>
            {notification.subtitle}
          </Text>
        </View>
        {notification.isUnread && <View style={styles.dot} />}
      </View>
      {!isLast && <View style={styles.divider} />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    position: 'relative',
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  iconText: {
    fontSize: 18,
  },
  content: {
    flex: 1,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  category: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '600',
  },
  timeLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
    position: 'absolute',
    right: 16,
    top: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginLeft: 68,
  },
});

