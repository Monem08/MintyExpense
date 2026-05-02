import React, { useState } from 'react';
import { View, ScrollView, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../theme/colors';
import { useTransactions } from '../state/TransactionStore';
import { ExpenseCategory } from '../models/category';
import BalanceCard from '../widgets/BalanceCard';
import CategoryChip from '../widgets/CategoryChip';
import SectionHeader from '../widgets/SectionHeader';
import SpendingChart from '../widgets/SpendingChart';
import TransactionTile from '../widgets/TransactionTile';

const HOME_CATEGORIES: ExpenseCategory[] = ['food', 'transport', 'bills', 'shopping'];

export default function HomeScreen() {
  const { recent, totalBalance, monthlyChangePct, weeklySpending } = useTransactions();
  const [selected, setSelected] = useState<ExpenseCategory>('food');
  const navigation = useNavigation<any>();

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
        <BalanceCard balance={totalBalance} monthlyChangePct={monthlyChangePct} />

        <View style={styles.gap} />
        <SectionHeader
          title="Categories"
          trailing={<Text style={styles.seeAll}>See All</Text>}
        />
        <View style={styles.smallGap} />
        <View style={styles.chips}>
          {HOME_CATEGORIES.map((c) => (
            <CategoryChip
              key={c}
              category={c}
              selected={c === selected}
              onPress={() => setSelected(c)}
            />
          ))}
        </View>

        <View style={styles.gap} />
        <SectionHeader title="Monthly Spending" />
        <View style={styles.smallGap} />
        <SpendingChart values={weeklySpending} />

        <View style={styles.gap} />
        <SectionHeader
          title="Recent Transactions"
          trailing={
            <TouchableOpacity>
              <MaterialIcons name="tune" size={20} color={Colors.onCarbon} />
            </TouchableOpacity>
          }
        />
        <View style={styles.smallGap} />
        <View style={styles.txCard}>
          {recent.map((tx, i) => (
            <TransactionTile
              key={tx.id}
              transaction={tx}
              showDivider={i < recent.length - 1}
              onPress={() => navigation.navigate('AddExpense', { transaction: tx })}
            />
          ))}
        </View>
        <View style={{ height: 100 }} />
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
  gap: { height: 24 },
  smallGap: { height: 8 },
  chips: { flexDirection: 'row', justifyContent: 'space-between' },
  seeAll: { color: Colors.mint, fontSize: 13, fontWeight: '600' },
  txCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.outline,
    overflow: 'hidden',
  },
});
