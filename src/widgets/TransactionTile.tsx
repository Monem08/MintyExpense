import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { Transaction } from '../models/transaction';
import { CATEGORIES } from '../models/category';

interface Props {
  transaction: Transaction;
  showDivider?: boolean;
  onPress?: () => void;
  onLongPress?: () => void;
  subtitle?: string;
}

export default function TransactionTile({
  transaction: tx,
  showDivider = false,
  onPress,
  onLongPress,
  subtitle,
}: Props) {
  const meta = CATEGORIES[tx.category];
  const isIncome = tx.amount > 0;
  const dateStr = new Date(tx.date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

  return (
    <TouchableOpacity
      style={[styles.tile, showDivider && styles.divider]}
      onPress={onPress}
      onLongPress={onLongPress}
      activeOpacity={0.7}
    >
      <View style={styles.iconWrap}>
        <MaterialIcons name={meta.icon as any} size={22} color={Colors.mint} />
      </View>
      <View style={styles.mid}>
        <Text style={styles.title} numberOfLines={1}>{tx.title}</Text>
        <Text style={styles.sub}>{subtitle ?? `${meta.label} · ${dateStr}`}</Text>
      </View>
      <Text style={[styles.amount, { color: isIncome ? Colors.positive : Colors.negative }]}>
        {isIncome ? '+' : '-'}${Math.abs(tx.amount).toFixed(2)}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  tile: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.outline,
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: 'rgba(0,255,194,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mid: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    color: Colors.onCarbon,
    fontSize: 15,
    fontWeight: '600',
  },
  sub: {
    color: Colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  amount: {
    fontSize: 15,
    fontWeight: '700',
  },
});
