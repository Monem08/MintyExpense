import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';

interface Props {
  balance: number;
  monthlyChangePct: number;
}

export default function BalanceCard({ balance, monthlyChangePct }: Props) {
  const isUp = monthlyChangePct >= 0;
  return (
    <View style={styles.card}>
      <Text style={styles.label}>TOTAL BALANCE</Text>
      <Text style={styles.balance}>${balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</Text>
      <View style={styles.row}>
        <MaterialIcons
          name={isUp ? 'trending-up' : 'trending-down'}
          size={16}
          color={isUp ? Colors.positive : Colors.negative}
        />
        <Text style={[styles.pct, { color: isUp ? Colors.positive : Colors.negative }]}>
          {' '}{Math.abs(monthlyChangePct).toFixed(1)}% this month
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.mint,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
  },
  label: {
    color: Colors.onMint,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    opacity: 0.7,
  },
  balance: {
    color: Colors.onMint,
    fontSize: 36,
    fontWeight: '800',
    marginTop: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  pct: {
    fontSize: 13,
    fontWeight: '600',
  },
});
