import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { ExpenseCategory, CATEGORIES } from '../models/category';

interface Props {
  category: ExpenseCategory;
  selected: boolean;
  onPress: () => void;
}

export default function CategoryChip({ category, selected, onPress }: Props) {
  const meta = CATEGORIES[category];
  return (
    <TouchableOpacity
      style={[styles.chip, selected && styles.selected]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={[styles.iconWrap, selected && styles.iconSelected]}>
        <MaterialIcons
          name={meta.icon as any}
          size={20}
          color={selected ? Colors.onMint : Colors.mint}
        />
      </View>
      <Text style={[styles.label, selected && styles.labelSelected]}>{meta.label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.outline,
    minWidth: 72,
  },
  selected: {
    backgroundColor: Colors.mint,
    borderColor: Colors.mint,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,255,194,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  iconSelected: {
    backgroundColor: 'rgba(0,38,28,0.2)',
  },
  label: {
    color: Colors.onCarbon,
    fontSize: 11,
    fontWeight: '600',
  },
  labelSelected: {
    color: Colors.onMint,
  },
});
