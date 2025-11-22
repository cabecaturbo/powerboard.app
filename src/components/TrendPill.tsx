import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface TrendPillProps {
  trend: number;
}

export const TrendPill: React.FC<TrendPillProps> = ({ trend }) => {
  const getTrendColor = () => {
    if (trend > 0) return '#10B981'; // green
    if (trend < 0) return '#EF4444'; // red
    return '#9CA3AF'; // gray
  };

  const getTrendText = () => {
    if (trend > 0) return `+${trend}`;
    if (trend < 0) return `${trend}`;
    return '–';
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.text, { color: getTrendColor() }]}>
        {getTrendText()}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  text: {
    fontSize: 14,
    fontWeight: '600',
  },
});

