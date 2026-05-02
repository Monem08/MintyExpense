import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { Bill, BILL_ICON_MAP } from '../models/bill';

interface Props {
  bill: Bill;
  onPress?: () => void;
}

export default function BillTile({ bill, onPress }: Props) {
  const iconName = BILL_ICON_MAP[bill.iconKind] ?? 'receipt-long';
  const dateStr = new Date(bill.dueDate).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

  const statusColor =
    bill.status === 'overdue'
      ? Colors.negative
      : bill.status === 'paid'
        ? Colors.positive
        : Colors.mint;

  return (
    <TouchableOpacity style={styles.tile} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.iconWrap}>
        <MaterialIcons name={iconName as any} size={22} color={Colors.mint} />
      </View>
      <View style={styles.mid}>
        <Text style={styles.name} numberOfLines={1}>{bill.name}</Text>
        <Text style={styles.biller}>{bill.biller} · Due {dateStr}</Text>
      </View>
      <View style={styles.right}>
        <Text style={styles.amount}>${bill.amount.toFixed(2)}</Text>
        <View style={[styles.badge, { backgroundColor: statusColor + '22' }]}>
          <Text style={[styles.badgeText, { color: statusColor }]}>
            {bill.status.toUpperCase()}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  tile: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.outline,
    padding: 16,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,255,194,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mid: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    color: Colors.onCarbon,
    fontSize: 15,
    fontWeight: '600',
  },
  biller: {
    color: Colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  right: {
    alignItems: 'flex-end',
  },
  amount: {
    color: Colors.onCarbon,
    fontSize: 15,
    fontWeight: '700',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    marginTop: 4,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
