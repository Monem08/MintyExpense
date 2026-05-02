import React, { useState } from 'react';
import { View, ScrollView, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';
import { useBills } from '../state/BillStore';
import { BillStatus } from '../models/bill';
import SectionHeader from '../widgets/SectionHeader';
import BillTile from '../widgets/BillTile';

type TabKey = 'upcoming' | 'paid' | 'overdue';

export default function BillsScreen() {
  const { upcoming, paid, overdue, totalMonthly, autoPayCount } = useBills();
  const [tab, setTab] = useState<TabKey>('upcoming');

  const billsForTab = tab === 'upcoming' ? upcoming : tab === 'paid' ? paid : overdue;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity>
            <MaterialIcons name="menu" size={24} color={Colors.mint} />
          </TouchableOpacity>
          <Text style={styles.brand}>Bill Reminders</Text>
        </View>
        <TouchableOpacity>
          <MaterialIcons name="notifications-none" size={24} color={Colors.mint} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        {/* Total Bills Card */}
        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}>MONTHLY BILLS</Text>
          <Text style={styles.totalAmount}>
            ${totalMonthly.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </Text>
          <Text style={styles.totalSub}>{upcoming.length + overdue.length} bills remaining</Text>
        </View>

        {/* Tabs */}
        <View style={styles.tabs}>
          {(['upcoming', 'paid', 'overdue'] as TabKey[]).map((t) => (
            <TouchableOpacity
              key={t}
              style={[styles.tab, tab === t && styles.tabActive]}
              onPress={() => setTab(t)}
            >
              <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 24 }} />
        <SectionHeader
          title={tab === 'upcoming' ? 'Next 7 Days' : tab === 'paid' ? 'Paid Bills' : 'Overdue'}
          trailing={
            <Text style={styles.pending}>
              {billsForTab.length} {tab === 'overdue' ? 'OVERDUE' : 'PENDING'}
            </Text>
          }
        />
        <View style={{ height: 8 }} />

        {billsForTab.map((bill) => (
          <View key={bill.id} style={{ marginBottom: 10 }}>
            <BillTile bill={bill} />
          </View>
        ))}

        {/* Auto-pay card */}
        <View style={{ height: 12 }} />
        <View style={styles.autoCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.autoTitle}>Auto-Pay Active</Text>
            <Text style={styles.autoSub}>
              {autoPayCount === 1
                ? '1 bill is set to auto-transfer this month'
                : `${autoPayCount} bills are set to auto-transfer this month`}
            </Text>
          </View>
          <View style={styles.autoIcon}>
            <MaterialIcons name="flash-on" size={22} color={Colors.mint} />
          </View>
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
  brand: { color: Colors.mint, fontSize: 20, fontWeight: '700', marginLeft: 10 },
  body: { paddingHorizontal: 20, paddingTop: 8 },
  totalCard: {
    backgroundColor: Colors.indigo,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
  },
  totalLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  totalAmount: { color: '#fff', fontSize: 34, fontWeight: '800', marginTop: 6 },
  totalSub: { color: 'rgba(255,255,255,0.6)', fontSize: 13, marginTop: 4 },
  tabs: { flexDirection: 'row', marginTop: 20 },
  tab: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.outline,
    marginRight: 8,
  },
  tabActive: {
    backgroundColor: Colors.mint,
    borderColor: Colors.mint,
  },
  tabText: { color: Colors.onCarbon, fontSize: 13, fontWeight: '600' },
  tabTextActive: { color: Colors.onMint },
  pending: {
    color: Colors.mint,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.1,
  },
  autoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.outline,
    padding: 18,
  },
  autoTitle: { color: Colors.onCarbon, fontSize: 16, fontWeight: '700' },
  autoSub: { color: Colors.textSecondary, fontSize: 13, marginTop: 4 },
  autoIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,255,194,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(0,255,194,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 16,
  },
});
