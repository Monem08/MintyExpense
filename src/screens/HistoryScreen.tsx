import React, { useState, useMemo } from 'react';
import {
  View,
  ScrollView,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../theme/colors';
import { useTransactions } from '../state/TransactionStore';
import { Transaction } from '../models/transaction';
import TransactionTile from '../widgets/TransactionTile';

const FILTERS = ['This Month', 'All Categories', 'Amount'];

export default function HistoryScreen() {
  const { transactions } = useTransactions();
  const [filter, setFilter] = useState('This Month');
  const [search, setSearch] = useState('');
  const navigation = useNavigation<any>();

  const filtered = useMemo(() => {
    let list = transactions;
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q),
      );
    }
    return list;
  }, [transactions, search]);

  const grouped = useMemo(() => {
    const map = new Map<string, Transaction[]>();
    for (const tx of filtered) {
      const key = new Date(tx.date).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      });
      const arr = map.get(key) ?? [];
      arr.push(tx);
      map.set(key, arr);
    }
    return map;
  }, [filtered]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.avatar}>
            <MaterialIcons name="person-outline" size={20} color={Colors.mint} />
          </View>
          <Text style={styles.brand}>MintyExpense</Text>
        </View>
        <TouchableOpacity>
          <MaterialIcons name="notifications-none" size={24} color={Colors.onCarbon} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        <View style={styles.searchBox}>
          <MaterialIcons name="search" size={20} color={Colors.hint} style={{ marginRight: 8 }} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search transactions..."
            placeholderTextColor={Colors.hint}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <View style={{ height: 16 }} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {FILTERS.map((f) => (
            <TouchableOpacity
              key={f}
              style={[styles.pill, filter === f && styles.pillActive]}
              onPress={() => setFilter(f)}
            >
              <Text style={[styles.pillText, filter === f && styles.pillTextActive]}>{f}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={{ height: 20 }} />
        {[...grouped.entries()].map(([date, txs]) => (
          <View key={date}>
            <Text style={styles.dateLabel}>{date.toUpperCase()}</Text>
            <View style={styles.txCard}>
              {txs.map((tx, i) => (
                <TransactionTile
                  key={tx.id}
                  transaction={tx}
                  showDivider={i < txs.length - 1}
                  onPress={() => navigation.navigate('AddExpense', { transaction: tx })}
                />
              ))}
            </View>
            <View style={{ height: 20 }} />
          </View>
        ))}
        <View style={{ height: 80 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.carbon },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 8,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.surfaceHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: { color: Colors.mint, fontSize: 20, fontWeight: '700', marginLeft: 10 },
  body: { paddingHorizontal: 20, paddingTop: 8 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.outline,
    paddingHorizontal: 14,
    height: 48,
  },
  searchInput: {
    flex: 1,
    color: Colors.onCarbon,
    fontSize: 14,
  },
  pill: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.outline,
    marginRight: 10,
  },
  pillActive: { backgroundColor: Colors.mint, borderColor: Colors.mint },
  pillText: { color: Colors.onCarbon, fontSize: 13, fontWeight: '600' },
  pillTextActive: { color: Colors.onMint },
  dateLabel: {
    color: Colors.textSecondary,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1.1,
    marginBottom: 8,
  },
  txCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.outline,
    overflow: 'hidden',
  },
});
