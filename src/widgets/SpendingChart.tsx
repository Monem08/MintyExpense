import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../theme/colors';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

interface Props {
  values: number[];
}

export default function SpendingChart({ values }: Props) {
  const max = Math.max(...values, 1);

  return (
    <View style={styles.container}>
      <View style={styles.bars}>
        {values.map((v, i) => {
          const h = Math.max((v / max) * 120, 4);
          return (
            <View key={i} style={styles.col}>
              <View style={[styles.bar, { height: h }]} />
              <Text style={styles.label}>{DAYS[i]}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.outline,
    padding: 16,
    paddingTop: 20,
  },
  bars: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 140,
  },
  col: {
    alignItems: 'center',
    flex: 1,
  },
  bar: {
    width: 28,
    borderRadius: 8,
    backgroundColor: Colors.mint,
    marginBottom: 8,
  },
  label: {
    color: Colors.textSecondary,
    fontSize: 11,
    fontWeight: '600',
  },
});
