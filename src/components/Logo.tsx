import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const Logo: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <View style={[styles.line, styles.blueLine]} />
        <View style={[styles.line, styles.yellowLine]} />
        <View style={[styles.line, styles.redLine]} />
      </View>
      <Text style={styles.text}>powerboard.app</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconContainer: {
    flexDirection: 'row',
    gap: 4,
    alignItems: 'center',
  },
  line: {
    width: 4,
    height: 28,
    borderRadius: 2,
  },
  blueLine: {
    backgroundColor: '#4169E1', // Royal/Kelly Blue
  },
  yellowLine: {
    backgroundColor: '#F5B800', // Athletic gold (darker yellow)
  },
  redLine: {
    backgroundColor: '#FF5757', // Lighter red (energetic)
  },
  text: {
    fontSize: 22,
    fontWeight: '800', // Extra bold
    color: '#000000', // Pure black
    letterSpacing: -0.8, // Condensed
    fontFamily: 'System',
  },
});

