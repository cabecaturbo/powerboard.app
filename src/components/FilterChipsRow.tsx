import React from 'react';
import { View, ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';

interface FilterChipsRowProps {
  chips: string[];
  selectedChip: string;
  onChipSelect: (chip: string) => void;
}

export const FilterChipsRow: React.FC<FilterChipsRowProps> = ({
  chips,
  selectedChip,
  onChipSelect,
}) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {chips.map((chip) => {
        const isSelected = chip === selectedChip;
        return (
          <TouchableOpacity
            key={chip}
            style={[styles.chip, isSelected && styles.selectedChip]}
            onPress={() => onChipSelect(chip)}
            activeOpacity={0.7}
          >
            <Text style={[styles.chipText, isSelected && styles.selectedChipText]}>
              {chip}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    paddingTop: 0,
    paddingBottom: 0,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingTop: 6,
    paddingBottom: 6,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 28,
    height: 28,
  },
  selectedChip: {
    backgroundColor: '#000000',
    borderColor: '#000000',
  },
  chipText: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '600',
    lineHeight: 13,
    includeFontPadding: false,
    textAlignVertical: 'center',
    padding: 0,
    margin: 0,
    letterSpacing: -0.2,
  },
  selectedChipText: {
    color: '#FFFFFF',
    fontWeight: '700',
    lineHeight: 13,
    includeFontPadding: false,
    textAlignVertical: 'center',
    padding: 0,
    margin: 0,
    letterSpacing: -0.2,
  },
});

